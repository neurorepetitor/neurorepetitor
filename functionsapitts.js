export async function onRequestPost(context) {
  try {
    const { text, voice } = await context.request.json();
    const apiKey = context.env.GEMINI_API_KEY;

    const resp = await fetch(
      `https://googleapis.com{apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: voice || "Aoede" }
              }
            }
          }
        })
      }
    );

    const data = await resp.json();
    const inlineAudio = data?.candidates?.[0]?.content?.parts?.[0]?.inlineData;
    if (!inlineAudio?.data) {
      return new Response("TTS audio unavailable", { status: 502 });
    }

    const binary = Uint8Array.from(atob(inlineAudio.data), (c) => c.charCodeAt(0));
    return new Response(binary, {
      headers: { "Content-Type": inlineAudio.mimeType || "audio/wav" }
    });
  } catch (err) {
    return new Response(err.message, { status: 500 });
  }
}
