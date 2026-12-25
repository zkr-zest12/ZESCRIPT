import {
  createHash,
  createHmac,
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";

const GLOBAL_STORE_KEY = "__robloxRobuxAccessStore";

function getStore() {
  const g = globalThis;
  if (!g[GLOBAL_STORE_KEY]) {
    const envSecret = process.env.SESSION_SECRET?.trim();
    const signingSecret = envSecret
      ? createHash("sha256").update(envSecret).digest()
      : randomBytes(32);
    const store = {
      signingSecret,
      claimedAdmin: null,
      keys: new Map(),
      rateLimits: new Map(),
    };
    g[GLOBAL_STORE_KEY] = store;

    const timer = setInterval(() => {
      pruneExpiredKeys();
    }, 30_000);
    if (typeof timer.unref === "function") {
      timer.unref();
    }
  }
  return g[GLOBAL_STORE_KEY];
}

export function pruneExpiredKeys(now = Date.now()) {
  const g = globalThis;
  const store = g[GLOBAL_STORE_KEY];
  if (!store) return 0;
  let removed = 0;
  for (const [code, record] of store.keys.entries()) {
    if (record.expiresAt !== null && now >= record.expiresAt) {
      store.keys.delete(code);
      removed += 1;
    }
  }
  return removed;
}

function safeEqual(a, b) {
  const hashA = createHash("sha256").update(a).digest();
  const hashB = createHash("sha256").update(b).digest();
  return timingSafeEqual(hashA, hashB);
}

function hashValue(value) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(value, salt, 64).toString("hex");
  return { salt, hash };
}

function verifySaltedHash(value, stored) {
  const derived = scryptSync(value, stored.salt, 64);
  const expected = Buffer.from(stored.hash, "hex");
  if (derived.length !== expected.length) return false;
  return timingSafeEqual(derived, expected);
}

export function hasEnvAdminCredentials() {
  return Boolean(
    process.env.ADMIN_ACCESS_KEY?.trim() && process.env.ADMIN_PASSWORD?.trim()
  );
}

export function isAdminConfigured() {
  const store = getStore();
  return hasEnvAdminCredentials() || store.claimedAdmin !== null;
}

export function claimAdminCredentials(rawKey, rawPassword) {
  const store = getStore();
  if (isAdminConfigured()) {
    return {
      ok: false,
      status: 409,
      error: "Admin credentials are already configured",
    };
  }

  const key = String(rawKey ?? "").trim();
  if (key.length < 4 || key.length > 64) {
    return {
      ok: false,
      status: 400,
      error: "Admin key must be between 4 and 64 characters",
    };
  }
  const password = String(rawPassword ?? "");
  if (password.length < 6 || password.length > 128) {
    return {
      ok: false,
      status: 400,
      error: "Admin password must be between 6 and 128 characters",
    };
  }

  store.claimedAdmin = {
    keyHash: hashValue(key),
    passwordHash: hashValue(password),
  };
  return { ok: true };
}

export function verifyAdminKey(rawKey) {
  const candidate = String(rawKey ?? "").trim();
  if (!candidate) return false;

  if (hasEnvAdminCredentials()) {
    return safeEqual(candidate, process.env.ADMIN_ACCESS_KEY.trim());
  }

  const store = getStore();
  if (!store.claimedAdmin) return false;
  return verifySaltedHash(candidate, store.claimedAdmin.keyHash);
}

export function verifyAdminPassword(rawPassword) {
  if (!rawPassword || typeof rawPassword !== "string") return false;

  if (hasEnvAdminCredentials()) {
    return safeEqual(rawPassword, process.env.ADMIN_PASSWORD);
  }

  const store = getStore();
  if (!store.claimedAdmin) return false;
  return verifySaltedHash(rawPassword, store.claimedAdmin.passwordHash);
}

const RATE_WINDOW_MS = 5 * 60 * 1000;
const MAX_FAILURES = 15;

export function checkRateLimit(ip) {
  const store = getStore();
  const entry = store.rateLimits.get(ip);
  if (!entry) return { allowed: true };

  const elapsed = Date.now() - entry.windowStart;
  if (elapsed > RATE_WINDOW_MS) {
    store.rateLimits.delete(ip);
    return { allowed: true };
  }

  if (entry.failures >= MAX_FAILURES) {
    return {
      allowed: false,
      retryAfterSec: Math.ceil((RATE_WINDOW_MS - elapsed) / 1000),
    };
  }
  return { allowed: true };
}

export function recordAuthFailure(ip) {
  const store = getStore();
  const now = Date.now();
  const existing = store.rateLimits.get(ip);
  if (!existing || now - existing.windowStart > RATE_WINDOW_MS) {
    store.rateLimits.set(ip, { failures: 1, windowStart: now });
  } else {
    existing.failures += 1;
  }
}

export function clearAuthFailures(ip) {
  getStore().rateLimits.delete(ip);
}

function signPayload(payloadObj) {
  const store = getStore();
  const payload = Buffer.from(JSON.stringify(payloadObj)).toString("base64url");
  const sig = createHmac("sha256", store.signingSecret)
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

function verifySignedToken(token) {
  const parts = String(token ?? "").split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  if (!payload || !sig) return null;

  const store = getStore();
  const expectedSig = createHmac("sha256", store.signingSecret)
    .update(payload)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    );
    if (typeof parsed.exp === "number" && Date.now() > parsed.exp) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function createAdminToken() {
  return signPayload({
    role: "admin",
    jti: randomBytes(8).toString("hex"),
    exp: Date.now() + 4 * 60 * 60 * 1000,
  });
}

export function verifyAdminAuthHeader(authHeader) {
  if (!authHeader || typeof authHeader !== "string") return false;
  const match = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
  if (!match) return false;
  const parsed = verifySignedToken(match[1]);
  return Boolean(parsed && parsed.role === "admin");
}

export function createUserAccessToken(code, expiresAt) {
  const exp =
    expiresAt !== null ? expiresAt : Date.now() + 365 * 24 * 60 * 60 * 1000;
  return signPayload({
    role: "user",
    key: code,
    exp,
  });
}

export function verifyUserAuthHeader(authHeader) {
  if (!authHeader || typeof authHeader !== "string") {
    return { ok: false, status: 401, error: "Unauthorized" };
  }
  const match = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
  if (!match) {
    return { ok: false, status: 401, error: "Unauthorized" };
  }
  const parsed = verifySignedToken(match[1]);
  if (!parsed || parsed.role !== "user" || typeof parsed.key !== "string") {
    return { ok: false, status: 401, error: "Access key expired or invalid" };
  }

  const now = Date.now();
  pruneExpiredKeys(now);
  const record = getStore().keys.get(parsed.key.toUpperCase());
  if (!record) {
    return { ok: false, status: 401, error: "Access key has expired or been revoked" };
  }
  if (record.expiresAt !== null && now >= record.expiresAt) {
    getStore().keys.delete(record.code);
    return { ok: false, status: 403, error: "Access key has expired" };
  }

  return {
    ok: true,
    code: record.code,
    expiresAt: record.expiresAt,
    durationLabel: record.durationLabel,
  };
}

const KEY_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateRandomKeyCode() {
  const bytes = randomBytes(7);
  let suffix = "";
  for (let i = 0; i < 7; i += 1) {
    suffix += KEY_ALPHABET[bytes[i] % KEY_ALPHABET.length];
  }
  return `KEY-${suffix}`;
}

function formatDurationLabel(unit, value) {
  if (unit === "lifetime" || value === null) return "Lifetime";
  if (unit === "minutes") return `${value} ${value === 1 ? "Minute" : "Minutes"}`;
  if (unit === "hours") return `${value} ${value === 1 ? "Hour" : "Hours"}`;
  if (unit === "days") return `${value} ${value === 1 ? "Day" : "Days"}`;
  return `${value} ${value === 1 ? "Month" : "Months"}`;
}

export function createAccessKey(input) {
  const store = getStore();
  pruneExpiredKeys();
  const unit = input.durationUnit;

  if (!["minutes", "hours", "days", "months", "lifetime"].includes(unit)) {
    return { ok: false, status: 400, error: "Invalid duration unit" };
  }

  let durationValue = null;
  if (unit !== "lifetime") {
    const rawVal = Number(input.durationValue);
    if (!Number.isInteger(rawVal) || rawVal < 1 || rawVal > 9999) {
      return {
        ok: false,
        status: 400,
        error: "Duration must be a whole number between 1 and 9999",
      };
    }
    durationValue = rawVal;
  }

  let code = String(input.code ?? "").trim().toUpperCase();
  if (!code) {
    code = generateRandomKeyCode();
  } else if (!/^[A-Z0-9_-]{4,40}$/.test(code)) {
    return {
      ok: false,
      status: 400,
      error:
        "Key code must be 4-40 characters using letters, numbers, hyphens, or underscores",
    };
  }

  if (verifyAdminKey(code)) {
    return {
      ok: false,
      status: 400,
      error: "Cannot use the reserved admin key as a user key",
    };
  }

  if (store.keys.has(code)) {
    return {
      ok: false,
      status: 409,
      error: "A key with this code already exists",
    };
  }

  const now = Date.now();
  let expiresAt = null;
  if (unit === "minutes" && durationValue !== null) {
    expiresAt = now + durationValue * 60 * 1000;
  } else if (unit === "hours" && durationValue !== null) {
    expiresAt = now + durationValue * 60 * 60 * 1000;
  } else if (unit === "days" && durationValue !== null) {
    expiresAt = now + durationValue * 24 * 60 * 60 * 1000;
  } else if (unit === "months" && durationValue !== null) {
    expiresAt = now + durationValue * 30 * 24 * 60 * 60 * 1000;
  }

  const record = {
    code,
    durationUnit: unit,
    durationValue,
    durationLabel: formatDurationLabel(unit, durationValue),
    createdAt: now,
    expiresAt,
  };

  store.keys.set(code, record);
  return { ok: true, key: record };
}

export function listAccessKeys() {
  const store = getStore();
  const now = Date.now();
  pruneExpiredKeys(now);
  return Array.from(store.keys.values())
    .sort((a, b) => b.createdAt - a.createdAt)
    .map((item) => ({
      ...item,
      expired: false,
    }));
}

export function deleteAccessKey(code) {
  pruneExpiredKeys();
  const normalized = String(code ?? "").trim().toUpperCase();
  return getStore().keys.delete(normalized);
}

export function verifyAccessKey(rawKey) {
  const trimmed = String(rawKey ?? "").trim();
  if (!trimmed) return { status: "invalid" };

  if (verifyAdminKey(trimmed)) {
    return { status: "admin_password_required" };
  }

  const now = Date.now();
  const normalized = trimmed.toUpperCase();
  const store = getStore();
  const record = store.keys.get(normalized);
  if (!record) return { status: "invalid" };

  if (record.expiresAt !== null && now >= record.expiresAt) {
    store.keys.delete(normalized);
    return { status: "expired" };
  }

  pruneExpiredKeys(now);

  return {
    status: "valid",
    code: record.code,
    durationLabel: record.durationLabel,
    expiresAt: record.expiresAt,
    accessToken: createUserAccessToken(record.code, record.expiresAt),
  };
}
