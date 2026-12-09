import ArrowIcon from "./ArrowIcon";
import type { FormEvent } from "react";
import { Link } from "react-router";

export default function HomeContactSection() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent("Consulta web Zenit3D");
    const body = encodeURIComponent(
      [
        `Nombre: ${String(data.get("name") || "")}`,
        `Email: ${String(data.get("email") || "")}`,
        "",
        String(data.get("message") || ""),
      ].join("\n"),
    );
    window.location.href = `mailto:info@zenit3d.com?subject=${subject}&body=${body}`;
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
          <span>Respuesta personalizada para cada proyecto.</span>
        </aside>

        <form className="contact-form home-contact-form" onSubmit={handleSubmit}>
          <div className="form-grid compact-form-grid">
            <label>
              <span>Nombre *</span>
              <input name="name" type="text" autoComplete="name" required placeholder="Tu nombre" />
            </label>
            <label>
              <span>Email *</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="nombre@empresa.com"
              />
            </label>
            <label className="form-wide">
              <span>Mensaje *</span>
              <textarea name="message" required rows={3} placeholder="¿En qué podemos ayudarte?" />
            </label>
          </div>
          <div className="compact-submit">
            <label className="privacy-check">
              <input type="checkbox" required />
              <span>
                He leído y acepto la <Link to="/politica-de-privacidad">política de privacidad</Link>. *
              </span>
            </label>
            <button className="button button-primary" type="submit">
              Enviar
              <ArrowIcon />
            </button>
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
