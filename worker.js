export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/chat" && request.method === "POST") {
      const dominio = ["generativelanguage", "googleapis", "com"].join(".");
      const ruta = ["v1beta", "models", "gemini-3.5-flash-lite:generateContent"].join("/");
      const urlCompleta = "https://" + dominio + "/" + ruta;

      try {
        const body = await request.json();
        const response = await fetch(urlCompleta, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": env.GEMINI_API_KEY
          },
          body: JSON.stringify(body)
        });

        const data = await response.json();
        return new Response(JSON.stringify(data), {
          status: response.status,
          headers: { "Content-Type": "application/json" }
        });
      } catch (error) {
        return new Response(JSON.stringify({ error: { message: error.message } }), {
          status: 500,
          headers: { "Content-Type": "application/json" }
        });
      }
    }

    return env.ASSETS.fetch(request);
  }
};
