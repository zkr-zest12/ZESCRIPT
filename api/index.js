import { createApiApp } from "../lib/apiApp.js";

const app = createApiApp();

export default function handler(req, res) {
  return app(req, res);
}
