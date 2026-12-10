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
        const parsed = JSON.parse(body);
        const sys = parsed.system_instruction?.parts?.[0]?.text || "";
        const msgs = [{ role: "system", content: sys }];
        for (const c of parsed.contents || []) {
          const txt = c.parts?.map(p => p.text).filter(Boolean).join(" ") || "Ответь ученику";
          msgs.push({ role: c.role === "model" ? "assistant" : "user", content: txt });
        }
        const orUrl = "https://" + "openrouter.ai" + "/api/v1/chat/completions";
        const orRes = await fetch(orUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + API_KEY
          },
          body: JSON.stringify({
            model: "google/gemini-2.0-flash-exp:free",
            messages: msgs
          })
        });
        const orData = await orRes.json();
        if (orData.error) throw new Error(orData.error.message);
        const replyText = orData.choices[0].message.content;
        const geminiFormat = { candidates: [{ content: { parts: [{ text: replyText }] } }] };
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(geminiFormat));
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
