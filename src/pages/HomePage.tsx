import { Link } from "react-router";
import laserEscaner from "../assets/photos/laser-escaner.jpg";
import videoAereo from "../assets/photos/video-aereo.jpg";
import heroNube from "../assets/photos/home-hero-poster.jpg";
import HeroVideo from "../components/HeroVideo";
import ArrowIcon from "../components/ArrowIcon";
import droneUav from "../assets/photos/drone-uav.jpg";
import estacionTotal from "../assets/photos/estacion-total.jpg";

const services = [
  {
    number: "01",
    href: "/servicios/catastro-registro",
    title: "Catastro y Registro",
    description:
      "Estudio preciso del terreno para diseñar, construir, controlar y regularizar proyectos.",
    items: [
      "Levantamientos topográficos",
      "Discrepancias catastrales",
      "Georreferenciación para el Registro",
      "Deslindes",
    ],
    image:
      estacionTotal,
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 6v8M10 39h28M17 39l7-25 7 25M14 25h20M7 14h34" />
        <circle cx="24" cy="14" r="3" />
      </svg>
    ),
  },
  {
    number: "02",
    href: "/servicios/fotogrametria-uav",
    title: "Topografía Drone",
    description:
      "Topografía aérea de alta resolución para generar ortomosaicos, modelos 3D y cartografía.",
    items: ["Nubes de puntos", "Curvas de nivel", "Ortofotografías", "Cálculo e informes", "Modelos digitales del terreno"],
    image:
      droneUav,
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M17 21h14v8H17zM10 16l7 5M38 16l-7 5M10 34l7-5M38 34l-7-5" />
        <circle cx="8" cy="14" r="4" />
        <circle cx="40" cy="14" r="4" />
        <circle cx="8" cy="36" r="4" />
        <circle cx="40" cy="36" r="4" />
        <path d="M21 29v5h6v-5" />
      </svg>
    ),
  },
  {
    number: "03",
    href: "/servicios/laser-escaner",
    title: "Láser Escáner",
    description:
      "Captura milimétrica de espacios y activos para documentar, modelar y coordinar.",
    items: ["Arquitectura - Patrimonio", "Ingeniería civil", "Minería y canteras", "Industria"],
    image:
      laserEscaner,
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 5 7 14v20l17 9 17-9V14L24 5Z" />
        <path d="m7 14 17 9 17-9M24 23v20M15 10l17 9M16 38V19" />
      </svg>
    ),
  },
  {
    number: "04",
    href: "/servicios/video-fotografia-drone",
    title: "Vídeo + Fotografía Drone",
    description:
      "Servicio audiovisual aéreo para reportajes, avances de obra, inspecciones y patrimonio.",
    items: [
      "Reportajes de vídeo y fotografía",
      "Seguimiento y control de obras",
      "Inspección de infraestructuras",
      "Patrimonio, paisaje y eventos",
    ],
    image:
      videoAereo,
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="6" y="12" width="28" height="25" rx="2" />
        <path d="m34 20 9-5v19l-9-5M13 12l3-5h9l3 5" />
        <circle cx="20" cy="24.5" r="6" />
      </svg>
    ),
  },
];

const whyItems = [
  "Más de 10 años de experiencia en proyectos internacionales",
  "Equipos de última generación",
  "Atención rápida y personalizada",
  "Datos precisos y trazables",
  "Entregables adaptados al proyecto",
];

const orderedServices = [services[1], services[2], services[0], services[3]];

export default function HomePage() {
  return (
    <main>
      <section className="hero" id="inicio">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <div className="hero-text">
            <h1>
              <span className="hero-title-line">Topografía Avanzada</span>
              <span className="hero-title-line">
                <span className="hero-title-drone">Drone</span>{" "}
                <span className="hero-title-laser">&amp; Láser Escáner</span>
              </span>
            </h1>
            <p className="hero-intro">
              Integramos topografía, drones y escaneo 3D para convertir el mundo físico en información
              precisa para cada proyecto.
            </p>
          </div>
          <div className="hero-actions">
            <a className="button button-primary" href="#servicios">
              Servicios
              <ArrowIcon />
            </a>
            <p>
              Datos precisos.
              <br />
              Decisiones más seguras.
            </p>
          </div>
        </div>

        <div className="hero-visual">
          <HeroVideo
            name="inicio"
            poster={heroNube}
            alt="Nube de puntos 3D de una estructura capturada con láser escáner"
          />
          <div className="image-wash" />
        </div>
      </section>

      <section className="services section" id="servicios">
        <div className="section-heading section-heading-single">
          <div>
            <h2>
              Servicios que conectan
              <br />
              <em>datos y realidad.</em>
            </h2>
            <p>
              Soluciones integrales para arquitectura, ingeniería, construcción, industria y gestión
              territorial.
            </p>
          </div>
        </div>

        <div className="service-grid">
          {orderedServices.map((service) => (
            <Link className="service-card" to={service.href} key={service.href}>
              <div className="service-card-image">
                <img src={service.image} alt={service.title} />
                <h3>{service.title}</h3>
                <span className="card-plus" aria-hidden="true" />
              </div>
              <p>{service.description}</p>
              <ul>
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </section>

      <section className="method why section" id="metodo">
        <div className="why-title">
          <h2>
            ¿Por qué elegir
            <br />
            <em>Zenit3D?</em>
          </h2>
        </div>
        <ul className="why-list">
          {whyItems.map((item) => (
            <li key={item}>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="m4 10.5 4 4 8-9" />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

    </main>
  );
}
