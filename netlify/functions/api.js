export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const API_KEY = "ВСТАВЬТЕ_СЮДА_ВАШ_КЛЮЧ";

    const url = "https://googleapis.com" + API_KEY;

    const googleResponse = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await googleResponse.json();
    return new Response(JSON.stringify(data), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: { message: err.message } }), {
      headers: { "Content-Type": "application/json" },
    });
  }
}
