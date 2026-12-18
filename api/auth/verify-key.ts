import {
  checkRateLimit,
  clearAuthFailures,
  recordAuthFailure,
  verifyAccessKey,
} from "../../lib/accessStore.ts";
import {
  type ApiRequest,
  type ApiResponse,
  getClientIp,
  readJsonBody,
  sendJson,
} from "../../lib/apiHelpers.ts";

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "POST") {
    sendJson(res, 405, { error: "Method not allowed" });
    return;
  }
  const ip = getClientIp(req);
  const limit = checkRateLimit(ip);
  if (!limit.allowed) {
    sendJson(res, 429, {
      error: `Too many attempts. Try again in ${limit.retryAfterSec}s.`,
    });
    return;
  }

  const body = await readJsonBody(req);
  const key = typeof body.key === "string" ? body.key : "";
  const result = verifyAccessKey(key);

  if (result.status === "admin_password_required") {
    clearAuthFailures(ip);
    sendJson(res, 200, { role: "admin_password_required" });
    return;
  }
  if (result.status === "valid") {
    clearAuthFailures(ip);
    sendJson(res, 200, {
      role: "user",
      code: result.code,
      durationLabel: result.durationLabel,
      expiresAt: result.expiresAt,
      accessToken: result.accessToken,
    });
    return;
  }
  if (result.status === "expired") {
    sendJson(res, 403, { error: "Access key has expired" });
    return;
  }

  recordAuthFailure(ip);
  sendJson(res, 401, { error: "Invalid access key" });
}
