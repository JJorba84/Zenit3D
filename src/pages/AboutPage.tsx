import ArrowIcon from "../components/ArrowIcon";
import ContactLink from "../components/ContactLink";
import { Link } from "react-router";

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div>
          <p className="eyebrow dark">Sobre Zenit3D</p>
          <h1>
            Precisión técnica.
            <br />
            <em>Visión completa.</em>
          </h1>
          <p>
            Somos un estudio especializado en topografía avanzada y captura de realidad. Combinamos
            experiencia de campo, tecnología 3D y una comunicación clara para convertir espacios,
            terrenos y activos en información útil.
          </p>
        </div>
        <figure>
          <img
            src="https://images.unsplash.com/photo-1628158088791-89567a8e84ec?auto=format&fit=crop&w=1400&q=85"
            alt="Técnico de topografía trabajando en campo"
          />
        </figure>
      </section>

      <section className="about-intro">
        <p className="eyebrow dark">Cómo trabajamos</p>
        <p>
          Cada proyecto empieza entendiendo qué decisión debe facilitar el dato. A partir de ahí
          definimos la metodología, la precisión y el formato de entrega más adecuados, sin añadir
          procesos que no aporten valor.
        </p>
      </section>

      <section className="about-values">
        <article>
          <h2>Rigor</h2>
          <p>
            Controlamos la captura, el procesamiento y la entrega para ofrecer resultados fiables.
          </p>
        </article>
        <article>
          <h2>Claridad</h2>
          <p>Traducimos información técnica compleja en entregables comprensibles y utilizables.</p>
        </article>
        <article>
          <h2>Adaptación</h2>
          <p>Seleccionamos la tecnología en función del proyecto, nunca al revés.</p>
        </article>
      </section>

      <section className="about-cta">
        <p>Topografía · UAS · Láser Escáner · BIM</p>
        <h2>El dato correcto cambia la forma de avanzar.</h2>
        <ContactLink className="button button-primary">
          Hablemos
          <ArrowIcon />
        </ContactLink>
      </section>
    </main>
  );
}
