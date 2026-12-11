import http from "http";
import fs from "fs";
import path from "path";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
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


        const gRes = await fetch(
          apiUrl,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-goog-api-key": GEMINI_API_KEY
            },
            body: body
          }
        );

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

  let filePath = req.url === "/" ? "index.html" : req.url.slice(1);
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    return res.end("Not found");
  }
  const ext = path.extname(filePath);
  const types = {
    ".html": "text/html",
    ".mp4": "video/mp4",
    ".png": "image/png",
    ".jpg": "image/jpeg"
  };
  res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, () => console.log("Server running on port " + PORT));
