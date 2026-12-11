import http from "http";
import fs from "fs";
import path from "path";
import crypto from "crypto";

process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
const AUTH_KEY = process.env.GIGACHAT_AUTH_KEY;
const PORT = process.env.PORT || 3000;

async function getGigaToken() {
  const authHost = ["ngw", "devices", "sberbank", "ru:9443"].join(".");
  const res = await fetch("https://" + authHost + "/api/v2/oauth", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      "Accept": "application/json",
      "RqUID": crypto.randomUUID(),
      "Authorization": "Basic " + AUTH_KEY
    },
    body: "scope=GIGACHAT_API_PERS"
  });
  const data = await res.json();
  if (!data.access_token) throw new Error(data.message || "Ошибка авторизации Сбера");
  return data.access_token;
}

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
          const txt = c.parts?.map(p => p.text).filter(Boolean).join(" ") || "Привет";
          msgs.push({ role: c.role === "model" ? "assistant" : "user", content: txt });
        }

        const token = await getGigaToken();
        const apiHost = ["gigachat", "devices", "sberbank", "ru"].join(".");
        const gRes = await fetch("https://" + apiHost + "/api/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
          },
          body: JSON.stringify({ model: "GigaChat", messages: msgs })
        });

        const gData = await gRes.json();
        if (gData.error) throw new Error(gData.error.message);
        const replyText = gData.choices[0].message.content;
        const format = { candidates: [{ content: { parts: [{ text: replyText }] } }] };

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(format));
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

