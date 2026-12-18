import {
  checkRateLimit,
  clearAuthFailures,
  createAdminToken,
  recordAuthFailure,
  verifyAdminKey,
  verifyAdminPassword,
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
  const password = typeof body.password === "string" ? body.password : "";

  if (!verifyAdminKey(key) || !verifyAdminPassword(password)) {
    recordAuthFailure(ip);
    sendJson(res, 401, { error: "Invalid admin password" });
    return;
  }

  clearAuthFailures(ip);
  sendJson(res, 200, { adminToken: createAdminToken() });
}
