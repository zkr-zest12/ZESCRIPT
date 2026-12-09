import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import {
  getFeaturedUsers,
  getRobloxUserByUsername,
  getRobloxUserJoinedYear,
  searchRobloxUsers,
} from "./lib/roblox.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function createServer() {
  const app = express();
  app.use(express.json());

  app.get("/api/roblox/users/featured", async (_req, res) => {
    const users = await getFeaturedUsers();
    res.json({ users });
  });

  app.get("/api/roblox/users/search", async (req, res) => {
    const username = String(req.query.username ?? "");
    const users = await searchRobloxUsers(username);
    res.json({ users });
  });

  app.get("/api/roblox/users/by-username/:username", async (req, res) => {
    const result = await getRobloxUserByUsername(String(req.params.username ?? ""));
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.json(result.user);
  });

  app.get("/api/roblox/users/:id", async (req, res) => {
    const id = String(req.params.id ?? "").trim();
    if (!/^\d+$/.test(id)) {
      res.status(400).json({ error: "Invalid user ID" });
      return;
    }

    const joinedYear = await getRobloxUserJoinedYear(id);
    res.json({ joinedYear });
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  const PORT = Number(process.env.PORT || 3000);
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

createServer();
