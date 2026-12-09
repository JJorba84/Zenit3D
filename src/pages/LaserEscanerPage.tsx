import { Link } from "react-router";
import type { ServiceHub } from "../data/services";
import HeroVideo from "../components/HeroVideo";
import hero from "../assets/photos/ls-hero-poster.jpg";
import arqPlanos from "../assets/photos/ls-arq-planos.jpg";
import arqBim from "../assets/photos/ls-arq-bim.jpg";
import patPlanta from "../assets/photos/ls-pat-planta.jpg";
import patNave from "../assets/photos/ls-pat-nave.jpg";
import civilPuente from "../assets/photos/ls-civil-puente.jpg";
import civilNube from "../assets/photos/ls-civil-nube.jpg";
import civilAcero from "../assets/photos/ls-civil-acero.jpg";
import minTunel from "../assets/photos/ls-min-tunel.jpg";
import minDem from "../assets/photos/ls-min-dem.jpg";
import minBancos from "../assets/photos/ls-min-bancos.jpg";
import indNube from "../assets/photos/ls-ind-nube.jpg";
import indBim from "../assets/photos/ls-ind-bim.jpg";
import indRender from "../assets/photos/ls-ind-render.jpg";

type Figure = { src: string; alt: string; caption: string; wide?: boolean; ratio?: number; contain?: boolean; tall?: boolean };
type Group = { title: string; text?: string; uses?: string[] };
type Sub = {
  heading?: string;
  tagline?: string;
  paragraphs: string[];
  usesLabel?: string;
  uses?: string[];
  groups?: Group[];
  formats?: string[];
  zigzag?: boolean;
  stack?: boolean;
  figures: Figure[];
};
type Sector = { id: string; title: string; lead: string; tone: string; subs: Sub[] };

const sectors: Sector[] = [
  {
    id: "arquitectura",
    title: "Arquitectura",
    lead: "Captura rápida y de alta precisión del estado real de la edificación, para trabajar sin volver a campo.",
    tone: "rose",
    subs: [
      {
        heading: "Estados actuales - Planimetrías - BIM",
        zigzag: true,
        paragraphs: [
          "Capturamos de forma masiva toda la geometría del edificio, con tiempos de ejecución más cortos y una precisión superior a la de un levantamiento convencional.",
          "La nube de puntos de alta densidad resultante es un registro fiel del estado actual. A partir de ella obtenemos la planimetría —plantas, secciones y alzados— y podemos resolver cualquier consulta o medición posterior sin necesidad de volver a terreno.",
          "Esa misma información es la base para desarrollar el modelo BIM de la edificación, cuando el proyecto lo requiere.",
        ],
        usesLabel: "Entregables",
        uses: [
          "Planimetría 2D del Estado Actual: Plantas, Secciones y Alzados",
          "Nube de puntos de alta densidad a color y georreferenciada",
          "Ortoimágenes de alta resolución",
          "Modelado BIM",
          "Recorridos interactivos",
        ],
        figures: [
          { src: arqBim, alt: "Modelo BIM de un edificio junto a su nube de puntos", caption: "Modelo BIM y nube de puntos" },
          { src: arqPlanos, alt: "Secciones, alzado y vista 3D de un edificio", caption: "Planos y secciones" },
        ],
      },
      {
        heading: "Patrimonio",
        tagline: "Tecnología al servicio de la historia.",
        zigzag: true,
        paragraphs: [
          "Documentamos el estado actual del patrimonio edificado con precisión milimétrica, preservando para el futuro su información geométrica, técnica y estructural.",
          "El registro permite, además, realizar un seguimiento periódico: control de deformaciones, detección de grietas y nuevas consultas sobre la nube de puntos, sin tener que intervenir de nuevo sobre el edificio.",
        ],
        usesLabel: "¿Para qué sirve?",
        uses: [
          "Registro íntegro del Estado Actual",
          "Control de deformaciones y detección de grietas",
          "Planimetría 2D y modelos As-Built (BIM)",
          "Recorridos interactivos",
        ],
        figures: [
          { src: patNave, alt: "Nube de puntos de la nave central de una iglesia", caption: "Nube de puntos RGB" },
          { src: patPlanta, alt: "Planta de una iglesia obtenida de la nube de puntos", caption: "Planta del edificio", contain: true },
        ],
      },
    ],
  },
  {
    id: "ingenieria-civil",
    title: "Ingeniería civil",
    lead: "Adquisición rápida y precisa de geometrías complejas en puentes, infraestructuras y obras.",
    tone: "blue",
    subs: [
      {
        paragraphs: [
          "Las nubes de puntos densas, con precisión milimétrica, permiten elaborar modelos 3D detallados, planos As-Built, control de deformaciones, monitoreo, cálculo de volúmenes y topografía.",
        ],
        usesLabel: "Ventajas",
        uses: [
          "Mediciones muy detalladas, de carácter milimétrico",
          "Reducción de tiempos de trabajo y de costes",
          "Geometrías de zonas de difícil acceso",
          "Menos accidentes: sin contacto físico con la zona de trabajo",
        ],
        figures: [
          { src: civilPuente, alt: "Escáner láser sobre un trípode frente a un puente", caption: "Escaneo de un puente", wide: true, ratio: 3.4 },
          { src: civilNube, alt: "Nube de puntos de un puente metálico", caption: "Nube de puntos del puente" },
          { src: civilAcero, alt: "Nube de puntos de un nudo de estructura metálica", caption: "Detalle de estructura metálica" },
        ],
      },
    ],
  },
  {
    id: "mineria-canteras",
    title: "Minería y canteras",
    lead: "Producción, precisión y seguridad.",
    tone: "sand",
    subs: [
      {
        paragraphs: [
          "Las canteras son nuestra especialización: levantamientos periódicos para controlar el avance de los frentes, calcular volúmenes y preparar los planos topográficos del plan de labores. Lo combinamos con el dron para cubrir toda la superficie sin perder detalle en frentes y taludes.",
          "En túneles la captura es rápida y poco invasiva, sin entrar en el frente de excavación, y permite detectar y monitorizar grietas comparándolas con exploraciones previas.",
        ],
        usesLabel: "¿Para qué sirve?",
        uses: [
          "Control de excavación y deformaciones",
          "Perfiles longitudinales y transversales",
          "Levantamiento y monitoreo de taludes",
          "Detección y monitoreo de grietas",
          "Cálculo de volumen de acopios",
          "Planos para el plan de labores",
        ],
        figures: [
          { src: minBancos, alt: "Modelo digital de los bancos de una explotación a cielo abierto", caption: "Bancos de una explotación", wide: true, ratio: 2.4 },
          { src: minTunel, alt: "Nube de puntos de un túnel con tuberías y cableado", caption: "Túnel: nube de puntos" },
          { src: minDem, alt: "Modelo digital del terreno de una cantera con colores por altura", caption: "Modelo digital de una cantera" },
        ],
      },
    ],
  },
  {
    id: "industria",
    title: "Industria",
    lead: "Un estándar de la industria, más allá del simple registro espacial.",
    tone: "peach",
    subs: [
      {
        stack: true,
        paragraphs: [
          "El escaneado 3D permite reproducir y analizar plantas e instalaciones sin parar su actividad y sin contacto con la maquinaria, y compara la nube de puntos con el modelo teórico para detectar desviaciones.",
        ],
        groups: [
          {
            title: "Control de plantas industriales",
            uses: ["Piping y planos de elementos aislados", "Control de calidad frente al modelo teórico"],
          },
          {
            title: "Industria energética",
            uses: [
              "Estudios previos al montaje de torres, subestaciones y aerogeneradores",
              "Verticalidad, altura de cableados y ensamblajes",
              "Estado de los elementos para su renovación",
            ],
          },
        ],
        figures: [
          { src: indNube, alt: "Nube de puntos de una planta industrial coloreada por intensidad", caption: "Nube de puntos", ratio: 2.96 },
          { src: indBim, alt: "Modelo BIM en escala de grises de una planta industrial", caption: "Modelado BIM", ratio: 2.96 },
          { src: indRender, alt: "Modelo renderizado de una planta industrial con estructuras amarillas", caption: "Modelo renderizado", ratio: 2.54 },
        ],
      },
    ],
  },
];

const deliverables = [
  {
    title: "Nubes de puntos",
    text: "Nubes de puntos de alta resolución, base para modelos digitales fieles a la realidad, planos As-Built y análisis de deformaciones y desviaciones.",
    formats: ["E57", "RCS", "LAS"],
  },
  {
    title: "Ortoimágenes",
    text: "Permiten, dentro del entorno CAD, realizar mediciones rápidas y precisas de cualquier plano de interés: longitudinal, transversal u oblicuo.",
    formats: ["JPG", "GeoTIFF"],
  },
  {
    title: "Modelos digitales 3D",
    text: "Modelos tridimensionales inteligentes de cualquier estructura, edificación o terreno (modelos BIM).",
    formats: ["RVT", "IFC"],
  },
  {
    title: "Planos y secciones",
    text: "Se generan de forma automática a partir del modelo 3D, lo que acelera los flujos de trabajo y la toma de decisiones.",
    formats: ["DWG / DXF", "PDF"],
  },
  {
    title: "Topografía y relieves",
    text: "En cuestión de segundos se obtiene la geometría del entorno, con menos tiempo y coste que la topografía tradicional y sin exponer a los trabajadores.",
    formats: ["DWG / DXF", "GeoTIFF"],
  },
  {
    title: "Visor web",
    text: "Comparte con tus clientes imágenes detalladas del entorno por Internet, con medidas de precisión y comentarios que mejoran la comunicación y el avance del proyecto.",
    formats: ["Enlace web", "Recorrido 360°"],
  },
];

function Ticks({ items }: { items: string[] }) {
  return (
    <ul className="ls-ticks">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Fig({ figure }: { figure: Figure }) {
  return (
    <figure
      className={figure.wide ? "ls-fig ls-fig-wide" : "ls-fig"}
      style={{ aspectRatio: figure.ratio ? String(figure.ratio) : undefined }}
    >
      <img className={figure.contain ? "is-contain" : undefined} src={figure.src} alt={figure.alt} />
      <figcaption>{figure.caption}</figcaption>
    </figure>
  );
}

function SubText({ sub }: { sub: Sub }) {
  return (
    <>
      {sub.heading && <h3>{sub.heading}</h3>}
      {sub.tagline && <p className="ls-tagline">{sub.tagline}</p>}
      {sub.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </>
  );
}

function SubUses({ sub }: { sub: Sub }) {
  return (
    <>
      {sub.uses && (
        <>
          <p className="ls-label">{sub.usesLabel ?? "¿Para qué sirve?"}</p>
          <Ticks items={sub.uses} />
        </>
      )}
      {sub.groups?.map((group) => (
        <div className="ls-group" key={group.title}>
          <h4>{group.title}</h4>
          {group.text && <p>{group.text}</p>}
          {group.uses && <Ticks items={group.uses} />}
        </div>
      ))}
    </>
  );
}

function SubBlock({ sub }: { sub: Sub }) {
  if (sub.zigzag) {
    return (
      <div className="ls-sub ls-zz">
        <div className="ls-zz-row">
          <div className="ls-sub-text">
            <SubText sub={sub} />
          </div>
          <Fig figure={sub.figures[0]} />
        </div>
        <div className="ls-zz-row ls-zz-rev">
          <Fig figure={sub.figures[1]} />
          <div className="ls-sub-text">
            <SubUses sub={sub} />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="ls-sub">
      <div className="ls-sub-text">
        <SubText sub={sub} />
        <SubUses sub={sub} />
      </div>
      <div className={sub.stack ? "ls-gallery ls-stack" : "ls-gallery"}>
        {sub.figures.map((figure) => (
          <Fig figure={figure} key={figure.src} />
        ))}
      </div>
    </div>
  );
}

export default function LaserEscanerPage({ service }: { service: ServiceHub }) {
  return (
    <main className={`hub-page td-page ls-page hub-${service.tone}`}>
      <section className="hub-hero td-hero">
        <div className="hub-hero-image">
          <HeroVideo name="laser" poster={hero} alt="Nube de puntos en color del interior de una iglesia" />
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

      <div className="ls-sectors">
        {sectors.map((sector) => (
          <section className={`ls-frame ls-${sector.tone}`} id={sector.id} key={sector.id}>
            <header className="ls-head">
              <h2>{sector.title}</h2>
              <p className="ls-lead">{sector.lead}</p>
            </header>
            {sector.subs.map((sub, index) => (
              <SubBlock sub={sub} key={sub.heading ?? index} />
            ))}
          </section>
        ))}
      </div>

      <section className="td-advantages ls-deliv">
        <h3>Entregables</h3>
        <div className="ls-deliv-list">
          {deliverables.map((item) => (
            <article className="ls-deliv-row" key={item.title}>
              <div className="ls-deliv-text">
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
              <ul className="td-adv">
                {item.formats.map((format) => (
                  <li key={format}>{format}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
