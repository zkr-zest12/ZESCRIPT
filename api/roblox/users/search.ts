import type { IncomingMessage, ServerResponse } from "node:http";
import { searchRobloxUsers } from "../../../lib/roblox.ts";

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
    const parsed = new URL(req.url, "http://localhost");
    username = parsed.searchParams.get("username") ?? "";
  }

  const users = await searchRobloxUsers(String(username ?? ""));
  sendJson(res, 200, { users });
}
