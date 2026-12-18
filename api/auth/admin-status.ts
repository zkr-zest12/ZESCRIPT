import { isAdminConfigured } from "../../lib/accessStore.ts";
import { type ApiRequest, type ApiResponse, sendJson } from "../../lib/apiHelpers.ts";

export default function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "GET") {
    sendJson(res, 405, { error: "Method not allowed" });
    return;
  }
  sendJson(res, 200, { configured: isAdminConfigured() });
}
