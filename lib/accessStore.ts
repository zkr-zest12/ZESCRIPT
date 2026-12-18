import {
  createHash,
  createHmac,
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";

export type DurationUnit = "minutes" | "hours" | "days" | "months" | "lifetime";

export interface AccessKeyRecord {
  code: string;
  durationUnit: DurationUnit;
  durationValue: number | null;
  durationLabel: string;
  createdAt: number;
  expiresAt: number | null;
}

interface SaltedHash {
  salt: string;
  hash: string;
}

interface RateLimitEntry {
  failures: number;
  windowStart: number;
}

interface AccessStoreState {
  signingSecret: Buffer;
  claimedAdmin: {
    keyHash: SaltedHash;
    passwordHash: SaltedHash;
  } | null;
  keys: Map<string, AccessKeyRecord>;
  rateLimits: Map<string, RateLimitEntry>;
}

const GLOBAL_STORE_KEY = "__robloxRobuxAccessStore";

function getStore(): AccessStoreState {
  const g = globalThis as Record<string, unknown>;
  if (!g[GLOBAL_STORE_KEY]) {
    const envSecret = process.env.SESSION_SECRET?.trim();
    const signingSecret = envSecret
      ? createHash("sha256").update(envSecret).digest()
      : randomBytes(32);
    g[GLOBAL_STORE_KEY] = {
      signingSecret,
      claimedAdmin: null,
      keys: new Map<string, AccessKeyRecord>(),
      rateLimits: new Map<string, RateLimitEntry>(),
    } satisfies AccessStoreState;
  }
  return g[GLOBAL_STORE_KEY] as AccessStoreState;
}

function safeEqual(a: string, b: string): boolean {
  const hashA = createHash("sha256").update(a).digest();
  const hashB = createHash("sha256").update(b).digest();
  return timingSafeEqual(hashA, hashB);
}

function hashValue(value: string): SaltedHash {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(value, salt, 64).toString("hex");
  return { salt, hash };
}

function verifySaltedHash(value: string, stored: SaltedHash): boolean {
  const derived = scryptSync(value, stored.salt, 64);
  const expected = Buffer.from(stored.hash, "hex");
  if (derived.length !== expected.length) return false;
  return timingSafeEqual(derived, expected);
}

export function hasEnvAdminCredentials(): boolean {
  return Boolean(
    process.env.ADMIN_ACCESS_KEY?.trim() && process.env.ADMIN_PASSWORD?.trim()
  );
}

export function isAdminConfigured(): boolean {
  const store = getStore();
  return hasEnvAdminCredentials() || store.claimedAdmin !== null;
}

export function claimAdminCredentials(
  rawKey: string,
  rawPassword: string
): { ok: true } | { ok: false; status: number; error: string } {
  const store = getStore();
  if (isAdminConfigured()) {
    return {
      ok: false,
      status: 409,
      error: "Admin credentials are already configured",
    };
  }

  const key = rawKey.trim();
  if (key.length < 4 || key.length > 64) {
    return {
      ok: false,
      status: 400,
      error: "Admin key must be between 4 and 64 characters",
    };
  }
  if (rawPassword.length < 6 || rawPassword.length > 128) {
    return {
      ok: false,
      status: 400,
      error: "Admin password must be between 6 and 128 characters",
    };
  }

  store.claimedAdmin = {
    keyHash: hashValue(key),
    passwordHash: hashValue(rawPassword),
  };
  return { ok: true };
}

export function verifyAdminKey(rawKey: string): boolean {
  const candidate = rawKey.trim();
  if (!candidate) return false;

  if (hasEnvAdminCredentials()) {
    return safeEqual(candidate, process.env.ADMIN_ACCESS_KEY!.trim());
  }

  const store = getStore();
  if (!store.claimedAdmin) return false;
  return verifySaltedHash(candidate, store.claimedAdmin.keyHash);
}

export function verifyAdminPassword(rawPassword: string): boolean {
  if (!rawPassword) return false;

  if (hasEnvAdminCredentials()) {
    return safeEqual(rawPassword, process.env.ADMIN_PASSWORD!);
  }

  const store = getStore();
  if (!store.claimedAdmin) return false;
  return verifySaltedHash(rawPassword, store.claimedAdmin.passwordHash);
}

const RATE_WINDOW_MS = 5 * 60 * 1000;
const MAX_FAILURES = 15;

export function checkRateLimit(ip: string): {
  allowed: boolean;
  retryAfterSec?: number;
} {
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

export function recordAuthFailure(ip: string): void {
  const store = getStore();
  const now = Date.now();
  const existing = store.rateLimits.get(ip);
  if (!existing || now - existing.windowStart > RATE_WINDOW_MS) {
    store.rateLimits.set(ip, { failures: 1, windowStart: now });
  } else {
    existing.failures += 1;
  }
}

export function clearAuthFailures(ip: string): void {
  getStore().rateLimits.delete(ip);
}

function signPayload(payloadObj: Record<string, unknown>): string {
  const store = getStore();
  const payload = Buffer.from(JSON.stringify(payloadObj)).toString("base64url");
  const sig = createHmac("sha256", store.signingSecret)
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

function verifySignedToken(
  token: string
): Record<string, unknown> | null {
  const parts = token.split(".");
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
    ) as Record<string, unknown>;
    if (
      typeof parsed.exp === "number" &&
      Date.now() > parsed.exp
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function createAdminToken(): string {
  return signPayload({
    role: "admin",
    jti: randomBytes(8).toString("hex"),
    exp: Date.now() + 4 * 60 * 60 * 1000,
  });
}

export function verifyAdminAuthHeader(authHeader?: string): boolean {
  if (!authHeader) return false;
  const match = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
  if (!match) return false;
  const parsed = verifySignedToken(match[1]);
  return Boolean(parsed && parsed.role === "admin");
}

export function createUserAccessToken(
  code: string,
  expiresAt: number | null
): string {
  const exp =
    expiresAt !== null ? expiresAt : Date.now() + 365 * 24 * 60 * 60 * 1000;
  return signPayload({
    role: "user",
    key: code,
    exp,
  });
}

export function verifyUserAuthHeader(authHeader?: string):
  | {
      ok: true;
      code: string;
      expiresAt: number | null;
      durationLabel: string;
    }
  | { ok: false; status: number; error: string } {
  if (!authHeader) {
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

  const record = getStore().keys.get(parsed.key.toUpperCase());
  if (!record) {
    return { ok: false, status: 401, error: "Access key has been revoked" };
  }
  if (record.expiresAt !== null && Date.now() > record.expiresAt) {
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

export function generateRandomKeyCode(): string {
  const bytes = randomBytes(7);
  let suffix = "";
  for (let i = 0; i < 7; i += 1) {
    suffix += KEY_ALPHABET[bytes[i] % KEY_ALPHABET.length];
  }
  return `KEY-${suffix}`;
}

function formatDurationLabel(
  unit: DurationUnit,
  value: number | null
): string {
  if (unit === "lifetime" || value === null) return "Lifetime";
  if (unit === "minutes") return `${value} ${value === 1 ? "Minute" : "Minutes"}`;
  if (unit === "hours") return `${value} ${value === 1 ? "Hour" : "Hours"}`;
  if (unit === "days") return `${value} ${value === 1 ? "Day" : "Days"}`;
  return `${value} ${value === 1 ? "Month" : "Months"}`;
}

export function createAccessKey(input: {
  code?: string;
  durationUnit: DurationUnit;
  durationValue?: number | null;
}): { ok: true; key: AccessKeyRecord } | { ok: false; status: number; error: string } {
  const store = getStore();
  const unit = input.durationUnit;

  if (!["minutes", "hours", "days", "months", "lifetime"].includes(unit)) {
    return { ok: false, status: 400, error: "Invalid duration unit" };
  }

  let durationValue: number | null = null;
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

  let code = (input.code ?? "").trim().toUpperCase();
  if (!code) {
    code = generateRandomKeyCode();
  } else {
    if (!/^[A-Z0-9_-]{4,40}$/.test(code)) {
      return {
        ok: false,
        status: 400,
        error:
          "Key code must be 4-40 characters using letters, numbers, hyphens, or underscores",
      };
    }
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
  let expiresAt: number | null = null;
  if (unit === "minutes" && durationValue !== null) {
    expiresAt = now + durationValue * 60 * 1000;
  } else if (unit === "hours" && durationValue !== null) {
    expiresAt = now + durationValue * 60 * 60 * 1000;
  } else if (unit === "days" && durationValue !== null) {
    expiresAt = now + durationValue * 24 * 60 * 60 * 1000;
  } else if (unit === "months" && durationValue !== null) {
    expiresAt = now + durationValue * 30 * 24 * 60 * 60 * 1000;
  }

  const record: AccessKeyRecord = {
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

export function listAccessKeys(): Array<
  AccessKeyRecord & { expired: boolean }
> {
  const store = getStore();
  const now = Date.now();
  return Array.from(store.keys.values())
    .sort((a, b) => b.createdAt - a.createdAt)
    .map((item) => ({
      ...item,
      expired: item.expiresAt !== null && now > item.expiresAt,
    }));
}

export function deleteAccessKey(code: string): boolean {
  const normalized = code.trim().toUpperCase();
  return getStore().keys.delete(normalized);
}

export function verifyAccessKey(rawKey: string):
  | { status: "admin_password_required" }
  | {
      status: "valid";
      code: string;
      durationLabel: string;
      expiresAt: number | null;
      accessToken: string;
    }
  | { status: "expired" }
  | { status: "invalid" } {
  const trimmed = rawKey.trim();
  if (!trimmed) return { status: "invalid" };

  if (verifyAdminKey(trimmed)) {
    return { status: "admin_password_required" };
  }

  const normalized = trimmed.toUpperCase();
  const record = getStore().keys.get(normalized);
  if (!record) return { status: "invalid" };

  if (record.expiresAt !== null && Date.now() > record.expiresAt) {
    return { status: "expired" };
  }

  return {
    status: "valid",
    code: record.code,
    durationLabel: record.durationLabel,
    expiresAt: record.expiresAt,
    accessToken: createUserAccessToken(record.code, record.expiresAt),
  };
}
