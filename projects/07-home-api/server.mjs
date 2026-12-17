// A tiny "home service" for tutorial 7. It runs on YOUR computer (or a VPS), not on Cloudflare.
// It only listens on 127.0.0.1, so nothing on the internet can reach it directly: the only way in
// is through your Cloudflare Tunnel. It also checks a shared key, so even the tunnel needs it.
//
//   npm start          → http://127.0.0.1:8765
//
// Endpoints (all need the header  X-Home-Key: <your HOME_API_KEY>):
//   GET  /status       → this machine's name, uptime, free memory, time
//   GET  /notes        → your notes
//   POST /notes        → add a note: {"text": "buy milk"}

import { createServer } from "node:http";
import { readFileSync, writeFileSync, renameSync, existsSync, mkdirSync } from "node:fs";
import { hostname, platform, uptime, freemem, totalmem } from "node:os";
import { timingSafeEqual, randomUUID } from "node:crypto";

const PORT = Number(process.env.PORT ?? 8765);
const KEY = process.env.HOME_API_KEY ?? readKeyFile();
const DATA_DIR = new URL("./data/", import.meta.url);
const NOTES = new URL("./notes.json", DATA_DIR);

if (!KEY || KEY.length < 24) {
  console.error("✗ No HOME_API_KEY (24+ characters). Run:  npm run make-key   then start again.");
  process.exit(1);
}

function readKeyFile() {
  const file = new URL("./.home-api-key", import.meta.url);
  return existsSync(file) ? readFileSync(file, "utf8").trim() : "";
}

function keyOk(given) {
  const a = Buffer.from(String(given ?? ""));
  const b = Buffer.from(KEY);
  return a.length === b.length && timingSafeEqual(a, b);
}

function loadNotes() {
  if (!existsSync(NOTES)) return [];
  // If the file is damaged we stop with an error instead of starting over and losing your notes.
  return JSON.parse(readFileSync(NOTES, "utf8"));
}

function saveNotes(notes) {
  mkdirSync(DATA_DIR, { recursive: true });
  // Write a temporary file first, then swap it in, so a crash never leaves a half-written file.
  const tmp = new URL("./notes.json.tmp", DATA_DIR);
  writeFileSync(tmp, JSON.stringify(notes, null, 2));
  renameSync(tmp, NOTES);
}

function send(res, status, body) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

async function readJson(req, limit = 4096) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) throw new Error("too big");
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", "http://home");
  if (!keyOk(req.headers["x-home-key"])) return send(res, 401, { error: "missing or wrong X-Home-Key" });

  if (req.method === "GET" && url.pathname === "/status") {
    return send(res, 200, {
      machine: hostname(),
      system: platform(),
      uptimeHours: Math.round((uptime() / 3600) * 10) / 10,
      freeMemoryGB: Math.round((freemem() / 1e9) * 10) / 10,
      totalMemoryGB: Math.round((totalmem() / 1e9) * 10) / 10,
      time: new Date().toISOString(),
    });
  }

  if (req.method === "GET" && url.pathname === "/notes") {
    try {
      return send(res, 200, { notes: loadNotes().slice(-50) });
    } catch (err) {
      console.error("✗ Could not read data/notes.json:", err.message);
      return send(res, 500, { error: "the home computer could not read its notes file (see its terminal)" });
    }
  }

  if (req.method === "POST" && url.pathname === "/notes") {
    let text;
    try {
      ({ text } = await readJson(req));
    } catch {
      return send(res, 400, { error: "send JSON like {\"text\": \"...\"} (max 4 KB)" });
    }
    if (typeof text !== "string" || !text.trim() || text.length > 500) {
      return send(res, 400, { error: "text must be 1-500 characters" });
    }
    try {
      const notes = loadNotes();
      const note = { id: randomUUID(), text: text.trim(), added: new Date().toISOString() };
      notes.push(note);
      saveNotes(notes.slice(-500));
      return send(res, 201, { added: note });
    } catch (err) {
      console.error("✗ Could not save the note:", err.message);
      return send(res, 500, { error: "the home computer could not save the note (see its terminal)" });
    }
  }

  send(res, 404, { error: "not found", try: ["GET /status", "GET /notes", "POST /notes"] });
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`✓ Home API running at http://127.0.0.1:${PORT}  (Ctrl+C to stop)`);
});
