import { verifyUserAuthHeader } from "../../lib/accessStore.ts";
import { type ApiRequest, type ApiResponse, sendJson } from "../../lib/apiHelpers.ts";

export default function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "GET") {
    sendJson(res, 405, { error: "Method not allowed" });
    return;
  }

  const authHeader =
    typeof req.headers.authorization === "string"
      ? req.headers.authorization
      : undefined;

  const result = verifyUserAuthHeader(authHeader);
  if (!result.ok) {
    sendJson(res, result.status, { error: result.error });
    return;
  }

  sendJson(res, 200, {
    valid: true,
    code: result.code,
    expiresAt: result.expiresAt,
    durationLabel: result.durationLabel,
  });
}
