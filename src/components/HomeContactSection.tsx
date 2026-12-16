import ArrowIcon from "./ArrowIcon";
import { useState, type FormEvent } from "react";
import { Link } from "react-router";

export default function HomeContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [mailto, setMailto] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (key: string) => String(data.get(key) || "");

    setStatus("sending");
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: field("name"),
          email: field("email"),
          message: field("message"),
          web: field("web"),
          privacy: data.get("privacy") === "on",
        }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await res.json();
      if (!res.ok || !result.ok) throw new Error("send");
      form.reset();
      setStatus("sent");
    } catch {
      // Si el envío falla, se ofrece mandarlo desde el correo del visitante
      const body = `Nombre: ${field("name")}\nEmail: ${field("email")}\n\n${field("message")}`;
      const href = `mailto:info@zenit3d.com?subject=${encodeURIComponent("Consulta web Zenit3D")}&body=${encodeURIComponent(body)}`;
      setMailto(href);
      setStatus("error");
      window.location.href = href;
    }
  };

  return (
    <section className="home-contact-section" id="contacto">
      <div className="home-contact-heading">
        <h2>
          Contacta con <em>nosotros.</em>
        </h2>
      </div>

      <div className="contact-workspace home-contact-workspace">
        <aside className="compact-contact-details">
          <p>¿Empezamos?</p>
          <a href="mailto:info@zenit3d.com">info@zenit3d.com</a>
          <span>
            Con base en Madrid, trabajamos en toda España, sobre todo en la Comunidad de Madrid,
            Segovia, Ávila, Guadalajara, Toledo, Valladolid, Salamanca y Soria.
          </span>
        </aside>

        <form className="contact-form home-contact-form" onSubmit={handleSubmit}>
          <div className="form-grid compact-form-grid">
            <label>
              <span>Nombre *</span>
              <input name="name" type="text" autoComplete="name" required maxLength={100} placeholder="Tu nombre" />
            </label>
            <label>
              <span>Email *</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={200}
                placeholder="nombre@empresa.com"
              />
            </label>
            <label className="form-wide">
              <span>Mensaje *</span>
              <textarea name="message" required maxLength={5000} rows={3} placeholder="¿En qué podemos ayudarte?" />
            </label>
          </div>
          <div className="form-trap" aria-hidden="true">
            <input name="web" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          <div className="compact-submit">
            <label className="privacy-check">
              <input name="privacy" type="checkbox" required />
              <span>
                He leído y acepto la <Link to="/politica-de-privacidad">política de privacidad</Link>. *
              </span>
            </label>
            <button className="button button-primary" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Enviando…" : "Enviar"}
              <ArrowIcon />
            </button>
          </div>
          <div className="form-status" role="status" aria-live="polite">
            {status === "sent" && (
              <p>
                <strong>Mensaje enviado.</strong> Gracias por escribirnos; te responderemos lo antes
                posible.
              </p>
            )}
            {status === "error" && (
              <p className="is-error">
                <strong>No hemos podido enviar el mensaje.</strong>{" "}
                <a href={mailto}>Envíalo desde tu correo</a> o llámanos al{" "}
                <a href="tel:+34644264822">644 264 822</a>.
              </p>
            )}
          </div>
          <p className="form-legal">
            <strong>Información básica sobre protección de datos.</strong> Responsable: José Jorba García-Puente (Zenit3D).
            Finalidad: atender tu consulta o solicitud de presupuesto. Base jurídica: tu
            consentimiento. Destinatarios: no se ceden datos salvo obligación legal. Derechos:
            acceso, rectificación, supresión, oposición, limitación y portabilidad, escribiendo a
            info@zenit3d.com. Más información en la{" "}
            <Link to="/politica-de-privacidad">política de privacidad</Link>.
          </p>
        </form>
      </div>
    </section>
  );
}
