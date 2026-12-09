import ArrowIcon from "../components/ArrowIcon";
import { Link } from "react-router";

const detailedServices = [
  {
    number: "01",
    href: "/servicios/catastro-registro",
    title: "Topografía",
    lead: "La base precisa sobre la que se toman buenas decisiones.",
    description:
      "Realizamos levantamientos topográficos completos para arquitectura, ingeniería, obra civil y gestión de la propiedad. Entregamos información clara, contrastada y lista para integrarse en tu flujo de trabajo.",
    deliverables: [
      "Levantamientos planimétricos y altimétricos",
      "Replanteos y control de obra",
      "Cubicaciones y movimiento de tierras",
      "Catastro, registro y georreferenciación",
    ],
    image:
      "https://images.unsplash.com/photo-1628158088936-68ccaaa400dc?auto=format&fit=crop&w=1600&q=85",
    color: "earth",
  },
  {
    number: "02",
    href: "/servicios/fotogrametria-uav",
    title: "Topografía Drone",
    lead: "Perspectiva aérea convertida en información medible.",
    description:
      "Planificamos vuelos técnicos y procesamos imágenes de alta resolución para documentar grandes superficies con rapidez. El resultado permite analizar, medir y comparar el territorio sin perder detalle.",
    deliverables: [
      "Ortofotografías georreferenciadas",
      "Modelos digitales de terreno y superficie",
      "Nubes de puntos y mallas 3D",
      "Seguimiento temporal de obra",
    ],
    image:
      "https://images.unsplash.com/photo-1508444845599-5c89863b1c44?auto=format&fit=crop&w=1600&q=85",
    color: "ochre",
  },
  {
    number: "03",
    href: "/servicios/laser-escaner",
    title: "Láser escáner",
    lead: "Capturamos lo construido con precisión milimétrica.",
    description:
      "Digitalizamos edificios, instalaciones y espacios complejos para crear una base geométrica fiable. De la nube de puntos al modelo BIM, facilitamos rehabilitación, documentación as-built y coordinación técnica.",
    deliverables: [
      "Escaneo láser terrestre 3D",
      "Registro y limpieza de nubes de puntos",
      "Modelado Scan to BIM",
      "Planos, secciones y documentación as-built",
    ],
    image:
      "https://images.unsplash.com/photo-1682663810771-89d21838530f?auto=format&fit=crop&w=1600&q=85",
    color: "slate",
  },
  {
    number: "04",
    href: "/servicios/video-fotografia-drone",
    title: "Vídeo + fotografía drone",
    lead: "Una mirada aérea para explicar el proyecto completo.",
    description:
      "Creamos contenido audiovisual técnico y corporativo para mostrar activos, territorios y avances de obra desde una perspectiva diferencial, cuidando tanto la información como la narrativa visual.",
    deliverables: [
      "Fotografía aérea de alta resolución",
      "Vídeo corporativo y de proyecto",
      "Registro periódico de obra",
      "Edición y piezas para comunicación",
    ],
    image:
      "https://images.unsplash.com/photo-1520870121499-7dddb6ccbcde?auto=format&fit=crop&w=1600&q=85",
    color: "rose",
  },
];

export default function ServicesPage() {
  return (
    <main className="services-page">
      <section className="services-hero">
        <p className="eyebrow dark">
          <span />
          Servicios Zenit3D
        </p>
        <div className="services-hero-title">
          <h1>
            Tecnología para entender
            <br />
            <em>cada dimensión.</em>
          </h1>
          <p>
            Combinamos captura de realidad, análisis territorial y comunicación visual para
            acompañar tu proyecto desde el terreno hasta la entrega final.
          </p>
        </div>
        <div className="services-jump">
          {detailedServices.map((service) => (
            <a href={`#servicio-${service.number}`} key={service.number}>
              {service.title}
            </a>
          ))}
        </div>
      </section>

      <div className="service-detail-list">
        {detailedServices.map((service) => (
          <section
            className={`service-detail service-detail-${service.color}`}
            id={`servicio-${service.number}`}
            key={service.number}
          >
            <div className="service-detail-image">
              <img src={service.image} alt={`${service.title} en un proyecto de Zenit3D`} />
            </div>
            <div className="service-detail-copy">
              <p className="service-kicker">Área de servicio</p>
              <h2>{service.title}</h2>
              <h3>{service.lead}</h3>
              <p>{service.description}</p>
              <div className="deliverables">
                <span>Qué podemos entregarte</span>
                <ul>
                  {service.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <Link className="service-link" to={service.href}>
                Explorar este servicio
                <span>⟶</span>
              </Link>
            </div>
          </section>
        ))}
      </div>

      <section className="services-closing">
        <p className="eyebrow dark">
          <span />
          Un proyecto, distintas tecnologías
        </p>
        <h2>
          ¿No tienes claro qué
          <br />
          servicio necesitas?
        </h2>
        <p>
          Cuéntanos el objetivo. Nosotros diseñamos la combinación de captura, procesamiento y
          entrega más adecuada.
        </p>
        <Link to="/#contacto" className="button button-primary">
          Contacta con nosotros
          <ArrowIcon />
        </Link>
      </section>
    </main>
  );
}
