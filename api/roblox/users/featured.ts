import type { IncomingMessage, ServerResponse } from "node:http";
import { getFeaturedUsers } from "../../../lib/roblox.ts";

interface ApiRequest extends IncomingMessage {
  query?: Record<string, string | string[] | undefined>;
}

interface ApiResponse extends ServerResponse {
  status?: (code: number) => ApiResponse;
  json?: (body: unknown) => void;
}

function sendJson(res: ApiResponse, statusCode: number, body: unknown) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
}

export default async function handler(_req: ApiRequest, res: ApiResponse) {
  const users = await getFeaturedUsers();
  sendJson(res, 200, { users });
}
