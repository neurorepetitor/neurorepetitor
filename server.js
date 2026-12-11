import http from "http";
import fs from "fs";
import path from "path";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const PORT = process.env.PORT || 3000;

function createWavHeader(pcmByteLength, sampleRate = 24000, numChannels = 1, bitsPerSample = 16) {
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const header = Buffer.alloc(44);

  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcmByteLength, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcmByteLength, 40);

  return header;
}

async function generateGeminiSpeech(text, voiceName, stylePrompt) {
  const host = ["generativelanguage", "googleapis", "com"].join(".");
  const models = [
    "gemini-3.8-flash-lite-tts",
    "gemini-3.8-flash-tts"
  ];

  const promptText = stylePrompt
    ? `Прочитай вслух следующий текст живым, тёплым человеческим голосом (${stylePrompt}), без лишних слов от себя:\n\n${text}`
    : text;

  const payload = {
    contents: [
      {
        role: "user",
        parts: [{ text: promptText }]
      }
    ],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {
            voiceName: voiceName || "Sulafat"
          }
        }
      }
    }
  };

  let lastError = "Не удалось сгенерировать голос Gemini";

  for (const model of models) {
    const url = `https://${host}/v1beta/models/${model}:generateContent`;
    const gRes = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": GEMINI_API_KEY
      },
      body: JSON.stringify(payload)
    });

    const gData = await gRes.json();
    if (!gRes.ok) {
      lastError = gData?.error?.message || `HTTP ${gRes.status}`;
      continue;
    }

    const parts = gData?.candidates?.[0]?.content?.parts || [];
    const audioPart = parts.find(p => p.inlineData && p.inlineData.data);
    if (audioPart) {
      const mimeType = audioPart.inlineData.mimeType || "audio/L16;rate=24000";
      const rawBuf = Buffer.from(audioPart.inlineData.data, "base64");

      if (mimeType.includes("wav") || mimeType.includes("mp3") || mimeType.includes("ogg")) {
        return { buffer: rawBuf, contentType: mimeType };
      }

      const rateMatch = mimeType.match(/rate=(\d+)/i);
      const sampleRate = rateMatch ? parseInt(rateMatch[1], 10) : 24000;
      const wavHeader = createWavHeader(rawBuf.length, sampleRate, 1, 16);
      return {
        buffer: Buffer.concat([wavHeader, rawBuf]),
        contentType: "audio/wav"
      };
    }
  }

  throw new Error(lastError);
}

const server = http.createServer(async (req, res) => {
  // 1. Быстрый диалог и распознавание голоса
  if (req.method === "POST" && req.url === "/api/chat") {
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", async () => {
      try {
        if (!GEMINI_API_KEY) {
          throw new Error("Не задана переменная GEMINI_API_KEY в настройках Railway");
        }

        const parsed = JSON.parse(body || "{}");
        const contents = [];

        if (Array.isArray(parsed.messages)) {
          for (const m of parsed.messages) {
            if (!m || !m.content) continue;
            contents.push({
              role: m.role === "assistant" ? "model" : "user",
              parts: [{ text: m.content }]
            });
          }
        }

        if (parsed.audioBase64) {
          contents.push({
            role: "user",
            parts: [
              {
                inlineData: {
                  mimeType: parsed.mimeType || "audio/webm",
                  data: parsed.audioBase64
                }
              },
              { text: "Услышь вопрос ученика из аудио и ответь ему тепло, живо и коротко (1–3 предложения)." }
            ]
          });
        }

        // Гарантируем, что последний ход принадлежит user (требование Gemini 3.5/3.6+)
        if (contents.length === 0 || contents[contents.length - 1].role === "model") {
          contents.push({ role: "user", parts: [{ text: "Привет!" }] });
        }

        const geminiPayload = {
          systemInstruction: {
            parts: [
              {
                text: (parsed.systemPrompt || "Ты добрый наставник.") +
                  " Отвечай живо, по делу и кратко (2–3 коротких предложения), без длинных вступлений."
              }
            ]
          },
          contents,
          generationConfig: {
            maxOutputTokens: 220,
            thinkingConfig: { thinkingLevel: "MINIMAL" }
          }
        };

        const host = ["generativelanguage", "googleapis", "com"].join(".");
        const chatModels = ["gemini-3.5-flash-lite", "gemini-3.8-flash"];
        let gData = null;
        let lastChatErr = "Ошибка Gemini Chat";

        for (const model of chatModels) {
          const apiUrl = `https://${host}/v1beta/models/${model}:generateContent`;
          const gRes = await fetch(apiUrl, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-goog-api-key": GEMINI_API_KEY
            },
            body: JSON.stringify(geminiPayload)
          });
          const data = await gRes.json();
          if (gRes.ok) {
            gData = data;
            break;
          }
          lastChatErr = data?.error?.message || `HTTP ${gRes.status}`;
        }

        if (!gData) {
          throw new Error(lastChatErr);
        }

        const reply =
          gData?.candidates?.[0]?.content?.parts?.[0]?.text ||
          "Я внимательно слушаю! Повтори, пожалуйста, вопрос чуть подробнее.";

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ reply }));
      } catch (e) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: e.message }));
      }
    });
    return;
  }

  // 2. Студийная человеческая озвучка Gemini Native Audio
  if (req.method === "POST" && req.url === "/api/tts") {
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", async () => {
      try {
        if (!GEMINI_API_KEY) {
          throw new Error("Не задана переменная GEMINI_API_KEY");
        }
        const parsed = JSON.parse(body || "{}");
        const rawText = (parsed.text || "").trim();
        if (!rawText) {
          res.writeHead(400, { "Content-Type": "application/json" });
          return res.end(JSON.stringify({ error: "Empty text" }));
        }

        const voice = parsed.voice || "Sulafat";
        const style = parsed.style || "тёплый, бархатистый, дружелюбный человеческий голос";

        const { buffer, contentType } = await generateGeminiSpeech(rawText, voice, style);
        res.writeHead(200, {
          "Content-Type": contentType,
          "Content-Length": buffer.length,
          "Cache-Control": "no-store"
        });
        res.end(buffer);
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
