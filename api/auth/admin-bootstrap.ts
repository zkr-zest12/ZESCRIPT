import { claimAdminCredentials } from "../../lib/accessStore.ts";
import {
  type ApiRequest,
  type ApiResponse,
  readJsonBody,
  sendJson,
} from "../../lib/apiHelpers.ts";

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "POST") {
    sendJson(res, 405, { error: "Method not allowed" });
    return;
  }
  const body = await readJsonBody(req);
  const adminKey = typeof body.adminKey === "string" ? body.adminKey : "";
  const adminPassword =
    typeof body.adminPassword === "string" ? body.adminPassword : "";

  const result = claimAdminCredentials(adminKey, adminPassword);
  if (!result.ok) {
    sendJson(res, result.status, { error: result.error });
    return;
  }
  sendJson(res, 201, { configured: true });
}
