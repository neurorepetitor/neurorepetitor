export async function onRequestPost(context) {
  try {
    const { systemPrompt, messages, image } = await context.request.json();
    const apiKey = context.env.GEMINI_API_KEY;

    const contents = (messages || []).map((m, idx) => {
      const parts = [{ text: m.content || "Посмотри изображение" }];
      const imgData = m.image || (idx === messages.length - 1 ? image : null);
      if (imgData && imgData.startsWith("data:image")) {
        const [meta, base64Data] = imgData.split(",");
        const mimeType = meta.match(/data:(.*?);/)?.[1] || "image/jpeg";
        parts.push({ inline_data: { mime_type: mimeType, data: base64Data } });
      }
      return { role: m.role === "assistant" ? "model" : "user", parts };
    });

    const resp = await fetch(
      `https://googleapis.com{apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents
        })
      }
    );

    const data = await resp.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Давай разберём это вместе!";
    return new Response(JSON.stringify({ reply }), {
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
