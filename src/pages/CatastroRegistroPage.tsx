import { Link } from "react-router";
import type { ServiceHub } from "../data/services";
import hero from "../assets/photos/estacion-total.jpg";
import mesa from "../assets/photos/catastro-mesa.jpg";

type Service = { title: string; text: string; items: string[] };

const services: Service[] = [
  {
    title: "Levantamientos topográficos de parcelas",
    text: "Medimos fincas rústicas y urbanas con GNSS RTK y estación total para obtener su forma, superficie y linderos reales, en coordenadas oficiales (ETRS89).",
    items: ["Plano de la parcela con superficie y linderos", "Coordenadas georreferenciadas", "DWG / DXF y PDF"],
  },
  {
    title: "Discrepancias catastrales",
    text: "Cuando la superficie o la forma que figura en el Catastro no coincide con la realidad, preparamos la documentación técnica y la tramitamos en la Sede Electrónica del Catastro.",
    items: ["Informe técnico de la discrepancia", "Tramitación en la Sede Electrónica", "Seguimiento del expediente"],
  },
  {
    title: "Georreferenciación para el Registro",
    text: "Elaboramos la representación gráfica georreferenciada de la finca para que la descripción registral, el Catastro y el terreno coincidan.",
    items: ["Representación gráfica georreferenciada", "Coordinación Catastro – Registro", "Archivo GML y PDF"],
  },
  {
    title: "Deslindes y amojonamientos",
    text: "Definimos y señalamos sobre el terreno los límites de la propiedad, con la documentación necesaria para las partes implicadas.",
    items: ["Replanteo de linderos", "Colocación de mojones", "Plano y documentación del deslinde"],
  },
  {
    title: "Segregaciones, agrupaciones e informes periciales",
    text: "Dividimos o unimos fincas y emitimos informes periciales topográficos para operaciones notariales, registrales o procedimientos judiciales.",
    items: ["Planos de segregación y agrupación", "Informe pericial topográfico", "Documentación para notaría y Registro"],
  },
];

export default function CatastroRegistroPage({ service }: { service: ServiceHub }) {
  return (
    <main className={`hub-page td-page hub-${service.tone}`}>
      <section className="hub-hero td-hero">
        <div className="hub-hero-image">
          <img src={hero} alt="Estación total y topógrafo junto a un muro de piedra que marca el lindero de una finca" />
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

      <section className="td-summary cr-summary">
        <h2>Catastro y Registro de la Propiedad</h2>
        <div className="td-summary-body">
          <div className="td-summary-text">
            <p>
              La información que consta en el Catastro y en el Registro de la Propiedad no siempre
              coincide con lo que existe realmente en el terreno. Esas diferencias de superficie, de
              linderos o de ubicación pueden bloquear una compraventa, una herencia, una
              segregación o una licencia.
            </p>
            <p>
              Medimos la finca con precisión topográfica y la contrastamos con la cartografía
              catastral y la descripción registral, para que los tres documentos cuenten lo mismo.
            </p>
            <p>
              Preparamos la documentación técnica y nos encargamos de su tramitación, desde la
              medición en campo hasta la entrega del expediente.
            </p>
          </div>
          <img
            className="td-summary-photo cr-photo"
            src={mesa}
            alt="Mesa de trabajo con un plano parcelario, una escritura y una ficha de datos"
          />
        </div>
        <div className="td-advantages">
          <h3>Ventajas</h3>
          <ul className="td-adv">
            <li>Claridad jurídica sobre la propiedad</li>
            <li>Documentación adaptada a cada procedimiento</li>
            <li>Precisión topográfica con GNSS RTK</li>
            <li>Acompañamiento de principio a fin</li>
          </ul>
        </div>
      </section>

      <section className="td-advantages ls-deliv cr-services">
        <h3>Servicios</h3>
        <div className="ls-deliv-list">
          {services.map((item) => (
            <article className="ls-deliv-row" key={item.title}>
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
