export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  try {
    const body = await req.json();
    const API_KEY = process.env.GEMINI_API_KEY;
    const domain = ["generativelanguage", "googleapis", "com"].join(".");
    const endpoint = "/v1beta/models/gemini-2.5-flash:generateContent";
    const fullUrl = "https://" + domain + endpoint;

    // 1. Формируем историю диалога в формате Gemini (user / model)
    const contents = (body.messages || []).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content || " " }]
    }));

    // 2. Если прикреплена картинка (доска или фото из чата) — добавляем её в последнее сообщение
    const rawImg = body.image || body.image_url;
    if (rawImg && typeof rawImg === "string") {
      const match = /^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/.exec(rawImg);
      if (match) {
        const inlineImage = {
          inlineData: {
            mimeType: match[1],
            data: match[2]
          }
        };
        if (contents.length > 0 && contents[contents.length - 1].role === "user") {
          contents[contents.length - 1].parts.push(inlineImage);
        } else {
          contents.push({ role: "user", parts: [inlineImage] });
        }
      }
    }

    if (contents.length === 0) {
      contents.push({ role: "user", parts: [{ text: "Привет!" }] });
    }

    // 3. Собираем правильный запрос для Gemini API
    const geminiPayload = {
      contents: contents,
      generationConfig: {
        temperature: 0.7
      }
    };

    if (body.systemPrompt) {
      geminiPayload.systemInstruction = {
        parts: [{ text: body.systemPrompt }]
      };
    }

    const googleResponse = await fetch(fullUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": API_KEY
      },
      body: JSON.stringify(geminiPayload)
    });

    const data = await googleResponse.json();

    if (!googleResponse.ok) {
      return new Response(JSON.stringify({ error: data.error || { message: "Gemini API error" } }), {
        status: googleResponse.status,
        headers: { "Content-Type": "application/json" }
      });
    }

    // 4. Извлекаем текст ответа и отдаём в поле reply, которое ждёт index.html
    const replyText =
      data?.candidates?.[0]?.content?.parts
        ?.map((p) => p.text || "")
        .join("")
        .trim() || "";

    return new Response(JSON.stringify({ reply: replyText }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: { message: err.message } }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};
