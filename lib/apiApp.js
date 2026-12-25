import express from "express";
import {
  checkRateLimit,
  claimAdminCredentials,
  clearAuthFailures,
  createAccessKey,
  createAdminToken,
  deleteAccessKey,
  isAdminConfigured,
  listAccessKeys,
  recordAuthFailure,
  verifyAccessKey,
  verifyAdminAuthHeader,
  verifyAdminKey,
  verifyAdminPassword,
  verifyUserAuthHeader,
} from "./accessStore.js";
import {
  getFeaturedUsers,
  getRobloxUserByUsername,
  getRobloxUserJoinedYear,
  searchRobloxUsers,
} from "./roblox.js";

function getClientIp(req) {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.trim()) {
    return fwd.split(",")[0].trim();
  }
  if (Array.isArray(fwd) && fwd[0]) {
    return fwd[0].split(",")[0].trim();
  }
  return req.ip || req.socket?.remoteAddress || "unknown";
}

export function createApiApp() {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", 1);

  // Guard for serverless runtimes (like Vercel) that may pre-parse req.body before Express runs
  app.use((req, _res, next) => {
    if (req.body !== undefined) {
      if (typeof req.body === "string") {
        try {
          req.body = req.body.trim() ? JSON.parse(req.body) : {};
        } catch {
          req.body = {};
        }
        req._body = true;
      } else if (Buffer.isBuffer(req.body)) {
        try {
          const text = req.body.toString("utf8").trim();
          req.body = text ? JSON.parse(text) : {};
        } catch {
          req.body = {};
        }
        req._body = true;
      } else if (typeof req.body === "object" && req.body !== null) {
        req._body = true;
      }
    }
    next();
  });

  app.use(express.json());

  app.get("/api/auth/admin-status", (_req, res) => {
    res.json({ configured: isAdminConfigured() });
  });

  app.post("/api/auth/admin-bootstrap", (req, res) => {
    const adminKey =
      typeof req.body?.adminKey === "string" ? req.body.adminKey : "";
    const adminPassword =
      typeof req.body?.adminPassword === "string" ? req.body.adminPassword : "";
    const result = claimAdminCredentials(adminKey, adminPassword);
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.status(201).json({ configured: true });
  });

  app.post("/api/auth/verify-key", (req, res) => {
    const ip = getClientIp(req);
    const limit = checkRateLimit(ip);
    if (!limit.allowed) {
      res.status(429).json({
        error: `Too many attempts. Try again in ${limit.retryAfterSec}s.`,
      });
      return;
    }

    const key = typeof req.body?.key === "string" ? req.body.key : "";
    const result = verifyAccessKey(key);
    if (result.status === "admin_password_required") {
      clearAuthFailures(ip);
      res.json({ role: "admin_password_required" });
      return;
    }
    if (result.status === "valid") {
      clearAuthFailures(ip);
      res.json({
        role: "user",
        code: result.code,
        durationLabel: result.durationLabel,
        expiresAt: result.expiresAt,
        accessToken: result.accessToken,
      });
      return;
    }
    if (result.status === "expired") {
      res.status(403).json({ error: "Access key has expired" });
      return;
    }

    recordAuthFailure(ip);
    res.status(401).json({ error: "Invalid access key" });
  });

  app.post("/api/auth/admin-login", (req, res) => {
    const ip = getClientIp(req);
    const limit = checkRateLimit(ip);
    if (!limit.allowed) {
      res.status(429).json({
        error: `Too many attempts. Try again in ${limit.retryAfterSec}s.`,
      });
      return;
    }

    const key = typeof req.body?.key === "string" ? req.body.key : "";
    const password =
      typeof req.body?.password === "string" ? req.body.password : "";

    if (!verifyAdminKey(key) || !verifyAdminPassword(password)) {
      recordAuthFailure(ip);
      res.status(401).json({ error: "Invalid admin password" });
      return;
    }

    clearAuthFailures(ip);
    res.json({ adminToken: createAdminToken() });
  });

  app.get("/api/auth/check-access", (req, res) => {
    const result = verifyUserAuthHeader(req.headers.authorization);
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.json({
      valid: true,
      code: result.code,
      expiresAt: result.expiresAt,
      durationLabel: result.durationLabel,
    });
  });

  app.get("/api/admin/keys", (req, res) => {
    if (!verifyAdminAuthHeader(req.headers.authorization)) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }
    res.json({ keys: listAccessKeys() });
  });

  app.post("/api/admin/keys", (req, res) => {
    if (!verifyAdminAuthHeader(req.headers.authorization)) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }
    const code = typeof req.body?.code === "string" ? req.body.code : undefined;
    const durationUnit = String(req.body?.durationUnit ?? "");
    const durationValue =
      req.body?.durationValue !== undefined && req.body?.durationValue !== null
        ? Number(req.body.durationValue)
        : null;

    const result = createAccessKey({ code, durationUnit, durationValue });
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.status(201).json({ key: result.key });
  });

  app.delete("/api/admin/keys/:code", (req, res) => {
    if (!verifyAdminAuthHeader(req.headers.authorization)) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }
    const code = String(req.params.code ?? "");
    const deleted = deleteAccessKey(code);
    if (!deleted) {
      res.status(404).json({ error: "Key not found" });
      return;
    }
    res.json({ ok: true });
  });

  app.get("/api/roblox/users/featured", async (_req, res) => {
    const users = await getFeaturedUsers();
    res.json({ users });
  });

  app.get("/api/roblox/users/search", async (req, res) => {
    const username = String(req.query.username ?? "");
    const users = await searchRobloxUsers(username);
    res.json({ users });
  });

  app.get("/api/roblox/users/by-username/:username", async (req, res) => {
    const result = await getRobloxUserByUsername(
      String(req.params.username ?? "")
    );
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.json(result.user);
  });

  app.get("/api/roblox/users/:id", async (req, res) => {
    const id = String(req.params.id ?? "").trim();
    if (!/^\d+$/.test(id)) {
      res.status(400).json({ error: "Invalid user ID" });
      return;
    }

    const joinedYear = await getRobloxUserJoinedYear(id);
    res.json({ joinedYear });
  });

  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "API route not found" });
  });

  return app;
}
