import {
  createAccessKey,
  listAccessKeys,
  verifyAdminAuthHeader,
  type DurationUnit,
} from "../../lib/accessStore.ts";
import {
  type ApiRequest,
  type ApiResponse,
  readJsonBody,
  sendJson,
} from "../../lib/apiHelpers.ts";

export default async function handler(req: ApiRequest, res: ApiResponse) {
  const authHeader =
    typeof req.headers.authorization === "string"
      ? req.headers.authorization
      : undefined;

  if (!verifyAdminAuthHeader(authHeader)) {
    sendJson(res, 401, { error: "Unauthorized" });
    return;
  }

  if (req.method === "GET") {
    sendJson(res, 200, { keys: listAccessKeys() });
    return;
  }

  if (req.method === "POST") {
    const body = await readJsonBody(req);
    const code = typeof body.code === "string" ? body.code : undefined;
    const durationUnit = String(body.durationUnit ?? "") as DurationUnit;
    const durationValue =
      body.durationValue !== undefined && body.durationValue !== null
        ? Number(body.durationValue)
        : null;

    const result = createAccessKey({ code, durationUnit, durationValue });
    if (!result.ok) {
      sendJson(res, result.status, { error: result.error });
      return;
    }
    sendJson(res, 201, { key: result.key });
    return;
  }

  sendJson(res, 405, { error: "Method not allowed" });
}
