import {
  deleteAccessKey,
  verifyAdminAuthHeader,
} from "../../../lib/accessStore.ts";
import {
  type ApiRequest,
  type ApiResponse,
  sendJson,
} from "../../../lib/apiHelpers.ts";

export default function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "DELETE") {
    sendJson(res, 405, { error: "Method not allowed" });
    return;
  }

  const authHeader =
    typeof req.headers.authorization === "string"
      ? req.headers.authorization
      : undefined;

  if (!verifyAdminAuthHeader(authHeader)) {
    sendJson(res, 401, { error: "Unauthorized" });
    return;
  }

  const rawCode = req.query?.code;
  let code = Array.isArray(rawCode) ? rawCode[0] : rawCode;
  if (!code && req.url) {
    const parts = req.url.split("?")[0].split("/");
    code = decodeURIComponent(parts[parts.length - 1] ?? "");
  }

  if (!code || !deleteAccessKey(code)) {
    sendJson(res, 404, { error: "Key not found" });
    return;
  }

  sendJson(res, 200, { ok: true });
}
