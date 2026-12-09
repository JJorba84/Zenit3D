import { Link } from "react-router";
import type { ServiceHub } from "../data/services";
import mapaFotogrametria from "../assets/photos/fotogrametria-mapa.png";
import curvasPlano from "../assets/photos/curvas-nivel-plano.jpg";
import mdtDem from "../assets/photos/mdt-dem.jpg";
import HeroVideo from "../components/HeroVideo";
import heroPoster from "../assets/photos/uav-hero-poster.jpg";
import nubePuntos from "../assets/photos/nube-puntos.jpg";
import orto1 from "../assets/photos/orto-1.jpg";
import orto2 from "../assets/photos/orto-2.jpg";
import orto3 from "../assets/photos/orto-3.jpg";
import calculoVolumenes from "../assets/photos/calculo-volumenes.jpg";
import calculoPlano from "../assets/photos/calculo-plano.jpg";
import calculoInforme from "../assets/photos/calculo-informe.jpg";

type Deliverable = {
  title: string;
  text: string[];
  formats: string[];
  image?: string;
  visual?: "zoom" | "reports";
};

const deliverables: Deliverable[] = [
  {
    title: "Nubes de puntos",
    text: [
      "Mediante procedimientos fotogramétricos generamos nubes de puntos georreferenciadas de alta precisión, con densidades de cientos de puntos por m². Cada píxel de las fotografías se convierte en un punto 3D.",
    ],
    formats: ["LAS", "E57", "RCS"],
    image: nubePuntos,
  },
  {
    title: "Mapas topográficos con curvas de nivel",
    text: [
      "Debido a la gran cantidad de información planimétrica y altimétrica de la que disponemos, se pueden generar planos y mapas topográficos con curvas de nivel, con un alto nivel de detalle.",
    ],
    formats: ["CAD (DWG / DXF)", "PDF"],
    image: curvasPlano,
  },
  {
    title: "Ortofotografías",
    text: [
      "Todas las medidas tomadas en campo dan lugar a ortoimágenes de alta definición sobre las que se pueden realizar mediciones.",
      "Las ortofotos pueden alcanzar una resolución de hasta 1 cm por píxel (GSD).",
    ],
    formats: ["GeoTIFF", "JPG", "KMZ"],
    visual: "zoom",
  },
  {
    title: "Cálculos e informes",
    text: [
      "A partir de los datos capturados, calculamos volúmenes de tierras, perfiles, secciones y alturas de objetos.",
      "Nuestros informes proporcionan información precisa para cada proyecto, desde volúmenes de acopios, rellenos y desmontes hasta planes de labores anuales para canteras.",
    ],
    formats: ["PDF"],
    visual: "reports",
  },
  {
    title: "Modelos digitales del terreno",
    text: [
      "Mediante la triangulación de la nube de puntos obtenemos modelos digitales del terreno, una representación fiel del terreno original con la que calcular volúmenes de tierras, perfiles, altura de objetos, etc.",
    ],
    formats: ["GeoTIFF"],
    image: mdtDem,
  },
];

const zoomSteps = [
  { src: orto1, alt: "Ortofoto de una zona completa", caption: "Vista general", width: 398, height: 412, ring: { x: 40.2, y: 58.7, size: 15 } },
  { src: orto2, alt: "Ampliación de la ortofoto sobre un recinto circular", caption: "Ampliación", width: 358, height: 266, ring: { x: 65, y: 85.7, size: 24 } },
  { src: orto3, alt: "Detalle del pavimento y la sombra de un árbol", caption: "Detalle a nivel de píxel", width: 528, height: 536 },
];

function ZoomSequence() {
  const [general, ampliacion, detalle] = zoomSteps;
  return (
    <div className="td-zoomwrap">
      <div className="td-nest">
        <img className="td-nest-img" src={general.src} alt={general.alt} />
        <span className="td-ring" style={{ left: `${general.ring!.x}%`, top: `${general.ring!.y}%`, width: `${general.ring!.size}%` }} />
        <span className="td-nest-label td-nest-label-main">{general.caption}</span>
        <div className="td-nest-inner" style={{ aspectRatio: `${ampliacion.width} / ${ampliacion.height}` }}>
          <img className="td-nest-img" src={ampliacion.src} alt={ampliacion.alt} />
          <span className="td-ring" style={{ left: `${ampliacion.ring!.x}%`, top: `${ampliacion.ring!.y}%`, width: `${ampliacion.ring!.size}%` }} />
        </div>
        <div className="td-nest-inner td-detail" style={{ aspectRatio: `${detalle.width} / ${detalle.height}` }}>
          <img className="td-nest-img" src={detalle.src} alt={detalle.alt} />
          <span className="td-nest-label">Ampliación GSD 2 cm</span>
        </div>
      </div>
      <svg className="td-zoom-arrows" viewBox="0 0 100 103.5" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <marker id="tdHead" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="3.6" markerHeight="3.6" orient="auto">
            <path d="M1 1L8 5L1 9" fill="none" stroke="#d9423a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </marker>
        </defs>
        <path d="M44.5 55.5 L50.5 46.5" markerEnd="url(#tdHead)" />
        <path d="M77.4 45.4 L79 62.6" markerEnd="url(#tdHead)" />
      </svg>
    </div>
  );
}

function ReportsCollage() {
  return (
    <div className="td-reports">
      <img className="td-reports-main" src={calculoVolumenes} alt="Cálculo de volúmenes de acopios sobre un modelo 3D" />
      <img src={calculoPlano} alt="Plano con perfiles longitudinales y transversales" />
      <img className="td-reports-top" src={calculoInforme} alt="Informe de calidad del procesado fotogramétrico" />
    </div>
  );
}

function Photo({ src, label, framed }: { src?: string; label: string; framed?: boolean }) {
  if (src) {
    return <img className={framed ? "td-photo td-photo-framed" : "td-photo"} src={src} alt={label} />;
  }
  return (
    <div className="td-photo td-photo-empty" role="img" aria-label={`Imagen pendiente: ${label}`}>
      <span>Imagen pendiente</span>
    </div>
  );
}

export default function TopografiaDronePage({ service }: { service: ServiceHub }) {
  return (
    <main className={`hub-page td-page hub-${service.tone}`}>
      <section className="hub-hero td-hero">
        <div className="hub-hero-image">
          <HeroVideo name="uav" poster={heroPoster} alt="Cabecera de Topografía Drone" />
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

      <section className="td-summary">
        <h2>Fotogrametría, Topografía y Cartografía</h2>
        <div className="td-summary-body">
          <div className="td-summary-text">
            <p>
              El uso de drones en fotogrametría ha revolucionado las aplicaciones de esta ciencia en
              el ámbito de la ingeniería, y en particular en la elaboración de la topografía y la
              cartografía.
            </p>
            <p>
              Los UAV han permitido reducir los costes de adquisición de datos y han supuesto un
              gran aumento de la precisión debido a la toma masiva de información.
            </p>
            <p>
              Esta tecnología es aplicada en aquellos proyectos que requieren información
              topográfica precisa de zonas inaccesibles, grandes superficies o para trabajos con una
              gran densidad de puntos, muy útiles para la optimización del cálculo de volúmenes de
              tierra.
            </p>
          </div>
          <img
            className="td-summary-photo td-summary-map"
            src={mapaFotogrametria}
            alt="Modelo 3D de un terreno con parcelas, sobrevolado por un dron de ala fija"
          />
        </div>
          <div className="td-advantages">
            <h3>Ventajas</h3>
            <ul className="td-adv">
              <li>Rápida y precisa</li>
              <li>Levantamiento de grandes superficies</li>
              <li>Zonas inaccesibles</li>
              <li>Reducción de costes</li>
            </ul>
          </div>
      </section>

      <section className="td-deliverables">
        <div className="td-deliv-frame">
        <h2>Entregables</h2>
        <div className="td-blocks">
          {deliverables.map((item) => (
            <article className="td-block" key={item.title}>
              {item.visual === "reports" ? (
                <ReportsCollage />
              ) : item.visual === "zoom" ? (
                <ZoomSequence />
              ) : (
                <Photo src={item.image} label={item.title} framed={item.title === "Mapas topográficos con curvas de nivel"} />
              )}
              <div className="td-block-text">
                <h3>{item.title}</h3>
                {item.text.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p className="td-formats-label">Formatos de entrega</p>
                <ul className="td-formats">
                  {item.formats.map((format) => (
                    <li key={format}>{format}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        </div>
      </section>
    </main>
  );
}
