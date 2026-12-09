import { Link } from "react-router";
import type { ServiceHub } from "../data/services";
import hero from "../assets/photos/vf-hero-poster.jpg";
import HeroVideo from "../components/HeroVideo";
import imgReportaje from "../assets/photos/vf-reportajes.jpg";
import imgObra from "../assets/photos/vf-seguimiento.jpg";
import imgInspeccion from "../assets/photos/vf-inspeccion.jpg";
import imgPatrimonio from "../assets/photos/vf-patrimonio.jpg";

type Service = { title: string; text: string; items: string[]; image: string; alt: string };

const services: Service[] = [
  {
    title: "Reportajes de vídeo y fotografía",
    image: imgReportaje,
    alt: "Vista aérea de un islote rocoso en el mar con una embarcación",
    text: "Producción audiovisual con drones y cámaras de alta resolución, con edición profesional, para empresas, instituciones y proyectos.",
    items: ["Vídeo editado en 4K", "Fotografía aérea de alta resolución", "Edición y postproducción"],
  },
  {
    title: "Seguimiento y control de obras",
    image: imgObra,
    alt: "Vista aérea de una excavación con cimentación y maquinaria",
    text: "Registramos el avance de la obra desde el aire con vuelos periódicos y puntos de vista repetidos, para comparar fases y documentar su estado.",
    items: ["Vuelos periódicos", "Imágenes comparables entre fechas", "Galería y vídeo de avance de obra"],
  },
  {
    title: "Inspección de infraestructuras",
    image: imgInspeccion,
    alt: "Detalle de la estructura metálica de un puente",
    text: "Revisión visual de cubiertas, fachadas, puentes, torres y otros elementos elevados, sin andamios ni acceso físico a zonas de riesgo.",
    items: ["Fotografía y vídeo de detalle", "Cubiertas, fachadas y estructuras", "Informe fotográfico"],
  },
  {
    title: "Patrimonio, paisaje y eventos",
    image: imgPatrimonio,
    alt: "Vista aérea de una ciudad al anochecer con rascacielos y montañas",
    text: "Documentamos desde el aire edificios singulares, parajes naturales y eventos, con una perspectiva que desde tierra no se puede conseguir.",
    items: ["Patrimonio cultural", "Parajes naturales", "Eventos y actos deportivos"],
  },
];

export default function VideoFotografiaPage({ service }: { service: ServiceHub }) {
  return (
    <main className={`hub-page td-page hub-${service.tone}`}>
      <section className="hub-hero td-hero vf-hero">
        <div className="hub-hero-image">
          <HeroVideo name="video" poster={hero} alt="Vista aérea al atardecer de una ciudad con rascacielos y montañas al fondo" />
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

      <section className="td-summary cr-summary vf-summary">
        <h2>Reportajes e inspección desde el aire</h2>
        <div className="td-summary-body">
          <div className="td-summary-text">
            <p>
              Combinamos drones con cámaras de alta resolución y edición profesional para entregar
              material audiovisual de calidad, tanto técnico como de comunicación.
            </p>
            <p>
              La perspectiva aérea permite ver una obra, una infraestructura o un paisaje completo
              y llegar a zonas de difícil acceso, de forma rápida y segura.
            </p>
            <p>
              Planificamos cada vuelo según el entorno, el objetivo técnico y la narrativa visual,
              para obtener material estable, detallado y listo para analizar o comunicar.
            </p>
          </div>
        </div>
        <div className="td-advantages">
          <h3>Ventajas</h3>
          <ul className="td-adv">
            <li>Acceso seguro a zonas inaccesibles</li>
            <li>Calidad 4K y edición profesional</li>
            <li>Documentación periódica y comparable</li>
            <li>Rapidez y reducción de costes</li>
          </ul>
        </div>
      </section>

      <section className="td-advantages ls-deliv cr-services">
        <h3>Servicios</h3>
        <div className="ls-deliv-list">
          {services.map((item) => (
            <article className="ls-deliv-row vf-row" key={item.title}>
              <img className="vf-row-img" src={item.image} alt={item.alt} />
              <div className="ls-deliv-text">
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
              <ul className="td-adv">
                {item.items.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
