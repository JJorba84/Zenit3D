import ArrowIcon from "../components/ArrowIcon";
import ContactLink from "../components/ContactLink";
import { Link } from "react-router";
import type { ServiceHub } from "../data/services";

export default function ServiceHubPage({ service }: { service: ServiceHub }) {
  return (
    <main className={`hub-page hub-${service.tone}`}>
      <section className="hub-hero">
        <div className="hub-hero-image">
          <img src={service.image} alt={`${service.title} en campo`} />
          <div className="hub-hero-shade" />
          <div className="hub-title-row">
            <div>
          <div className="hub-breadcrumb">
            <Link to="/#servicios">Servicios</Link>
            <span>/</span>
            <span>{service.title}</span>
          </div>
              <h1>{service.title}</h1>
              <p className="hub-subtitle">{service.subtitle}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="hub-description">
        <p>{service.description}</p>
      </section>

      {service.applications && (
        <section className="hub-applications hub-applications-visual">
          <div className="hub-applications-heading">
            <p className="eyebrow dark">Ámbitos de aplicación</p>
            <h2>Soluciones específicas para cada contexto.</h2>
          </div>
          <div className="application-blocks">
            {service.applications.map((application) => (
              <article className="application-block" key={application.slug}>
                <img src={application.image} alt="" />
                <div>
                  <h3>{application.title}</h3>
                  <p>{application.description}</p>
                  <ul>
                    {application.focus.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {service.scopes && (
        <section className="hub-scopes">
          <p className="eyebrow dark">Aplicaciones</p>
          <div>
            {service.scopes.map((scope) => (
              <article key={scope}>
                <h3>{scope}</h3>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="hub-benefits">
        <div className="hub-section-heading">
          <p className="eyebrow">Beneficios</p>
          <h2>Más información, menos incertidumbre.</h2>
        </div>
        <ol>
          {service.benefits.map((benefit) => (
            <li key={benefit}>
              <p>{benefit}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="hub-deliverables hub-deliverables-schema">
        <div>
          <p className="eyebrow dark">Entregables</p>
          <h2>Información lista para continuar.</h2>
        </div>
        <ol className="deliverable-list">
          {service.deliverables.map((deliverable) => (
            <li key={deliverable}>
              <p>{deliverable}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="hub-technology">
        <div>
          <p className="eyebrow dark">Tecnología</p>
          <h2>{service.technology}</h2>
        </div>
        <p>{service.technologyDescription}</p>
      </section>

      <section className="hub-cta">
        <p>¿Tienes un proyecto relacionado con {service.title.toLowerCase()}?</p>
        <h2>Convirtamos el terreno en información útil.</h2>
        <ContactLink className="button button-primary">
          Contactar
          <ArrowIcon />
        </ContactLink>
      </section>
    </main>
  );
}
