import type { IncomingMessage, ServerResponse } from "node:http";
import { getRobloxUserJoinedYear } from "../../../lib/roblox.ts";

interface ApiRequest extends IncomingMessage {
  query?: Record<string, string | string[] | undefined>;
}

interface ApiResponse extends ServerResponse {}

function sendJson(res: ApiResponse, statusCode: number, body: unknown) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  const queryId = req.query?.id;
  let id = Array.isArray(queryId) ? queryId[0] : queryId;

  if (!id && req.url) {
    const pathname = new URL(req.url, "http://localhost").pathname;
    const parts = pathname.split("/").filter(Boolean);
    id = decodeURIComponent(parts[parts.length - 1] ?? "");
  }

  const cleanId = String(id ?? "").trim();
  if (!/^\d+$/.test(cleanId)) {
    sendJson(res, 400, { error: "Invalid user ID" });
    return;
  }

  const joinedYear = await getRobloxUserJoinedYear(cleanId);
  sendJson(res, 200, { joinedYear });
}
