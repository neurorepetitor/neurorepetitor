import http from "http";
import fs from "fs";
import path from "path";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const PORT = process.env.PORT || 3000;

function escapeXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const server = http.createServer(async (req, res) => {
  // 1. Чат с Gemini
  if (req.method === "POST" && req.url === "/api/chat") {
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", async () => {
      try {
        if (!GEMINI_API_KEY) {
          throw new Error("Не задана переменная GEMINI_API_KEY в настройках Railway");
        }

        const host = ["generativelanguage", "googleapis", "com"].join(".");
        const apiUrl = "https://" + host + "/v1beta/models/gemini-3.5-flash-lite:generateContent";

        const gRes = await fetch(apiUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": GEMINI_API_KEY
          },
          body: body
        });

        const gData = await gRes.json();
        res.writeHead(gRes.status, { "Content-Type": "application/json" });
        res.end(JSON.stringify(gData));
      } catch (e) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: { message: e.message } }));
      }
    });
    return;
  }

  // 2. Нейронная бархатистая озвучка (Microsoft Neural TTS)
  if (req.method === "POST" && req.url === "/api/tts") {
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", async () => {
      try {
        const parsed = JSON.parse(body || "{}");
        const rawText = (parsed.text || "").trim();
        if (!rawText) {
          res.writeHead(400, { "Content-Type": "application/json" });
          return res.end(JSON.stringify({ error: "Empty text" }));
        }

        const voice = parsed.voice || "ru-RU-SvetlanaNeural";
        const rate = parsed.rate || "+10%";
        const pitch = parsed.pitch || "+0Hz";

        const tts = new MsEdgeTTS();
        await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);

        const safeText = escapeXml(rawText);
        const { audioStream } = await tts.toStream(safeText, { rate, pitch });

        const chunks = [];
        audioStream.on("data", chunk => chunks.push(chunk));
        audioStream.on("end", () => {
          const audioBuffer = Buffer.concat(chunks);
          res.writeHead(200, {
            "Content-Type": "audio/mpeg",
            "Content-Length": audioBuffer.length,
            "Cache-Control": "no-store"
          });
          res.end(audioBuffer);
        });
        audioStream.on("error", err => {
          if (!res.headersSent) {
            res.writeHead(500, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ error: err.message }));
          }
        });
      } catch (e) {
        if (!res.headersSent) {
          res.writeHead(500, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: e.message }));
        }
      }
    });
    return;
  }

  // 3. Раздача файлов сайта (index.html, видео .mp4, картинки)
  const cleanUrl = req.url.split("?")[0];
  let filePath = cleanUrl === "/" ? "index.html" : cleanUrl.slice(1);
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    return res.end("Not found");
  }
  const ext = path.extname(filePath).toLowerCase();
  const types = {
    ".html": "text/html; charset=utf-8",
    ".mp4": "video/mp4",
    ".webm": "video/webm",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp"
  };
  res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, () => console.log("Server running on port " + PORT));
