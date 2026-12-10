/**
 * Worker de Zenit3D: recibe el formulario de contacto (POST /api/contacto) y lo envía
 * por correo a info@zenit3d.com. El resto de la web son archivos estáticos (dist).
 */
const TO = "info@zenit3d.com";
const FROM = { email: "formulario@web.zenit3d.com", name: "Formulario web Zenit3D" };
const MAX_BODY = 20000;
const EMAIL_RE = /^[^\s@<>",;:]+@[^\s@<>",;:]+\.[^\s@<>",;:]{2,}$/;

const json = (status, data) =>
  Response.json(data, { status, headers: { "Cache-Control": "no-store" } });

const oneLine = (v) => String(v ?? "").replace(/[\u0000-\u001f\u007f]+/g, " ").trim();

async function handleContact(request, env) {
  if (request.method !== "POST") return json(405, { ok: false, error: "method" });

  // Solo desde la propia web
  const origin = request.headers.get("Origin");
  if (origin !== new URL(request.url).origin) return json(403, { ok: false, error: "origin" });

  const ip = request.headers.get("CF-Connecting-IP") || "desconocida";
  const { success } = await env.LIMITE.limit({ key: ip });
  if (!success) return json(429, { ok: false, error: "rate" });

  const raw = await request.text();
  if (raw.length > MAX_BODY) return json(413, { ok: false, error: "size" });

  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: "json" });
  }
  if (!data || typeof data !== "object") return json(400, { ok: false, error: "json" });

  // Campo trampa: las personas no lo ven; si viene relleno, es un robot
  if (data.web) return json(200, { ok: true });

  const name = oneLine(data.name);
  const email = oneLine(data.email);
  const message = String(data.message ?? "").trim();
  if (
    !name || name.length > 100 ||
    email.length > 200 || !EMAIL_RE.test(email) ||
    !message || message.length > 5000 ||
    data.privacy !== true
  ) {
    return json(400, { ok: false, error: "fields" });
  }

  try {
    await env.EMAIL.send({
      from: FROM,
      to: TO,
      replyTo: email,
      subject: `Consulta web de ${name}`,
      text: `Nombre: ${name}\nEmail: ${email}\n\n${message}\n\n--\nEnviado desde el formulario de zenit3d.com. Responde a este correo para contestar a ${name}.`,
    });
  } catch (err) {
    // Sin datos personales en el registro
    console.error("contacto: fallo de envío", err?.code || err?.name);
    return json(502, { ok: false, error: "send" });
  }
  return json(200, { ok: true });
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/contacto") return handleContact(request, env);
    if (pathname.startsWith("/api/")) return json(404, { ok: false, error: "not_found" });
    return env.ASSETS.fetch(request);
  },
};
