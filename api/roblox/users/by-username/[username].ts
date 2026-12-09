import type { IncomingMessage, ServerResponse } from "node:http";
import { getRobloxUserByUsername } from "../../../../lib/roblox.ts";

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
  const queryUsername = req.query?.username;
  let username = Array.isArray(queryUsername)
    ? queryUsername[0]
    : queryUsername;

  if (!username && req.url) {
    const pathname = new URL(req.url, "http://localhost").pathname;
    const parts = pathname.split("/").filter(Boolean);
    username = decodeURIComponent(parts[parts.length - 1] ?? "");
  }

  const result = await getRobloxUserByUsername(String(username ?? ""));
  if (!result.ok) {
    sendJson(res, result.status, { error: result.error });
    return;
  }

  sendJson(res, 200, result.user);
}
