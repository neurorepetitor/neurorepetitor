import http from "http";
import fs from "fs";
import path from "path";

const API_KEY = process.env.GEMINI_API_KEY || "ВСТАВЬТЕ_СЮДА_ВАШ_КЛЮЧ";
const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  if (req.method === "POST" && req.url === "/api/chat") {
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", async () => {
      try {
        const host = ["generativelanguage", "googleapis", "com"].join(".");
        const endpoint = "/v1beta/models/gemini-2.5-flash:generateContent?key=";
        const gRes = await fetch("https://" + host + endpoint + API_KEY, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body,
        });
        const data = await gRes.text();
        res.writeHead(gRes.status, { "Content-Type": "application/json" });
        res.end(data);
      } catch (e) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: { message: e.message } }));
      }
    });
    return;
  }

  let filePath = req.url === "/" ? "index.html" : req.url.slice(1);
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    return res.end("Not found");
  }
  const ext = path.extname(filePath);
  const types = { ".html": "text/html", ".mp4": "video/mp4", ".png": "image/png", ".jpg": "image/jpeg" };
  res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, () => console.log("Server running on port " + PORT));
