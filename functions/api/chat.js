export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const dominio = ["generativelanguage", "googleapis", "com"].join(".");
  const ruta = ["v1beta", "models", "gemini-3.5-flash-lite:generateContent"].join("/");
  const urlCompleta = "https://" + dominio + "/" + ruta;

  try {
    const response = await fetch(urlCompleta, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY
      },
      body: JSON.stringify(req.body)
    });

    const data = await response.json();
    return res.status(response.status).json(data);
  } catch (error) {
    return res.status(500).json({ error: { message: error.message } });
  }
}
