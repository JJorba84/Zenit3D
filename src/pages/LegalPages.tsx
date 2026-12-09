import type { ReactNode } from "react";
import { Link } from "react-router";
import { openCookieSettings } from "../components/CookieBanner";

const UPDATED = "9 de diciembre de 2026";

/** Dato pendiente de completar por el titular antes de publicar. */
const Todo = ({ children }: { children: ReactNode }) => (
  <mark className="legal-todo">[{children}]</mark>
);

function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="post-page legal-page">
      <article>
        <header className="post-head">
          <nav className="post-crumb">
            <Link to="/">Inicio</Link> – Legal
          </nav>
          <h1>{title}</h1>
          <p className="post-meta">Última actualización: {UPDATED}</p>
        </header>
        <div className="post-body">{children}</div>
      </article>
    </main>
  );
}

const Titular = () => (
  <ul>
    <li>
      <strong>Titular:</strong> <Todo>nombre y apellidos o razón social</Todo>
    </li>
    <li>
      <strong>NIF/CIF:</strong> <Todo>NIF o CIF</Todo>
    </li>
    <li>
      <strong>Domicilio:</strong> P.º de San Francisco de Sales, 1, 28003 Madrid
    </li>
    <li>
      <strong>Correo electrónico:</strong> <a href="mailto:info@zenit3d.com">info@zenit3d.com</a>
    </li>
    <li>
      <strong>Teléfono:</strong> <a href="tel:+34644264822">+34 644 264 822</a>
    </li>
  </ul>
);

/* ───────────── Política de privacidad ───────────── */
export function PrivacyPage() {
  return (
    <LegalLayout title="Política de privacidad">
      <p>
        En Zenit3D tratamos tus datos personales con respeto y de acuerdo con el Reglamento (UE)
        2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD). Esta política explica qué datos
        recogemos a través de <strong>zenit3d.com</strong>, para qué los usamos y qué derechos
        tienes.
      </p>

      <h2>1. Responsable del tratamiento</h2>
      <Titular />

      <h2>2. Qué datos recogemos</h2>
      <p>
        Solo los datos que nos facilitas al contactar con nosotros: nombre, correo electrónico y el
        contenido de tu mensaje. Si nos escribes o nos llamas directamente, trataremos también los
        datos que nos proporciones en esa comunicación.
      </p>
      <p>
        El formulario de contacto de la web prepara un mensaje de correo dirigido a{" "}
        <strong>info@zenit3d.com</strong> en tu propio programa de correo; la web no almacena esos
        datos en sus servidores. Los recibimos cuando tú envías el mensaje.
      </p>

      <h2>3. Para qué los usamos</h2>
      <ul>
        <li>Responder a tus consultas.</li>
        <li>Preparar y enviarte presupuestos o propuestas de trabajo que nos solicites.</li>
      </ul>
      <p>No tomamos decisiones automatizadas ni elaboramos perfiles con tus datos.</p>

      <h2>4. Base jurídica</h2>
      <ul>
        <li>
          Tu <strong>consentimiento</strong> (art. 6.1.a RGPD), que das al marcar la casilla del
          formulario y enviarnos el mensaje.
        </li>
        <li>
          La aplicación de <strong>medidas precontractuales</strong> a petición tuya (art. 6.1.b
          RGPD), cuando solicitas un presupuesto.
        </li>
      </ul>

      <h2>5. Cuánto tiempo conservamos los datos</h2>
      <p>
        El tiempo necesario para atender tu consulta o, si llegamos a trabajar juntos, mientras dure
        la relación. Después los conservaremos, debidamente bloqueados, durante los plazos legales
        de prescripción de posibles responsabilidades.
      </p>

      <h2>6. A quién se los comunicamos</h2>
      <p>
        No cedemos tus datos a terceros salvo obligación legal. Para prestar el servicio nos
        apoyamos en proveedores que actúan como encargados del tratamiento y con los que tenemos
        las garantías exigidas por el RGPD:
      </p>
      <ul>
        <li>
          <strong>Cloudflare</strong>: alojamiento y distribución de la web.
        </li>
        <li>
          <strong>Hostinger</strong>: servicio de correo electrónico del dominio.
        </li>
      </ul>
      <p>
        Si alguno de ellos trata datos fuera del Espacio Económico Europeo, lo hará con garantías
        adecuadas, como las cláusulas contractuales tipo de la Comisión Europea.
      </p>

      <h2>7. Tus derechos</h2>
      <p>Puedes ejercer en cualquier momento los derechos de:</p>
      <ul>
        <li>acceso a tus datos,</li>
        <li>rectificación de los datos inexactos,</li>
        <li>supresión,</li>
        <li>oposición al tratamiento,</li>
        <li>limitación del tratamiento,</li>
        <li>portabilidad,</li>
        <li>retirar tu consentimiento cuando quieras, sin que afecte a lo ya realizado.</li>
      </ul>
      <p>
        Escríbenos a <a href="mailto:info@zenit3d.com">info@zenit3d.com</a> indicando el derecho que
        quieres ejercer; si es necesario, te pediremos que acredites tu identidad. Si consideras que
        no hemos tratado tus datos correctamente, puedes presentar una reclamación ante la Agencia
        Española de Protección de Datos (
        <a href="https://www.aepd.es" target="_blank" rel="noreferrer">
          www.aepd.es
        </a>
        ).
      </p>

      <h2>8. Menores</h2>
      <p>
        Esta web no está dirigida a menores de 14 años y no recogemos conscientemente datos suyos.
      </p>

      <h2>9. Seguridad</h2>
      <p>
        Aplicamos medidas técnicas y organizativas razonables para proteger tus datos frente a
        pérdida, acceso no autorizado o uso indebido. La web se sirve siempre por conexión cifrada
        (HTTPS).
      </p>

      <h2>10. Enlaces a otras webs</h2>
      <p>
        Nuestra web enlaza a redes sociales (Instagram, LinkedIn, YouTube). Cada una tiene su propia
        política de privacidad, de la que no somos responsables.
      </p>

      <h2>11. Cambios en esta política</h2>
      <p>
        Podemos actualizar esta política para adaptarla a cambios legales o de la web. Siempre
        indicaremos arriba la fecha de la última actualización.
      </p>
      <p>
        Consulta también nuestra <Link to="/politica-de-cookies">política de cookies</Link> y el{" "}
        <Link to="/aviso-legal">aviso legal</Link>.
      </p>
    </LegalLayout>
  );
}

/* ───────────── Política de cookies ───────────── */
export function CookiesPage() {
  return (
    <LegalLayout title="Política de cookies">
      <p>
        Esta política explica qué cookies y tecnologías similares de almacenamiento usa{" "}
        <strong>zenit3d.com</strong>, para qué sirven y cómo puedes gestionarlas, conforme al
        artículo 22.2 de la Ley 34/2002 (LSSI-CE) y al RGPD.
      </p>

      <h2>1. Qué son las cookies</h2>
      <p>
        Son pequeños archivos que un sitio web guarda en tu dispositivo cuando lo visitas.
        Incluimos aquí también tecnologías equivalentes, como el almacenamiento local del
        navegador (<em>localStorage</em>).
      </p>

      <h2>2. Qué usamos en esta web</h2>
      <div className="legal-table-wrap">
        <table className="legal-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Tipo</th>
              <th>Finalidad</th>
              <th>Duración</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>zenit3d-cookie-consent</td>
              <td>Propia, técnica (almacenamiento local)</td>
              <td>Guardar tu elección sobre las cookies para no volver a preguntarte.</td>
              <td>12 meses</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Nuestro proveedor de alojamiento y seguridad (Cloudflare) puede emplear cookies técnicas
        estrictamente necesarias para proteger la web frente a ataques y tráfico automatizado. No
        se utilizan para analítica ni publicidad.
      </p>

      <h2>3. Cookies analíticas y publicitarias</h2>
      <p>
        <strong>Actualmente no usamos cookies analíticas, de personalización ni publicitarias.</strong>{" "}
        Si en el futuro las incorporamos, solo se activarán si das tu consentimiento y
        actualizaremos esta política con el detalle de cada cookie.
      </p>

      <h2>4. Cómo gestionar tu configuración</h2>
      <p>
        Puedes cambiar o retirar tu consentimiento en cualquier momento desde el botón{" "}
        <button type="button" className="legal-inline-btn" onClick={openCookieSettings}>
          Configurar cookies
        </button>
        , también disponible al pie de todas las páginas.
      </p>
      <p>
        Además, puedes bloquear o eliminar cookies desde la configuración de tu navegador:
      </p>
      <ul>
        <li>
          <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noreferrer">
            Google Chrome
          </a>
        </li>
        <li>
          <a
            href="https://support.mozilla.org/es/kb/borrar-cookies-y-datos-sitios-web-firefox"
            target="_blank"
            rel="noreferrer"
          >
            Mozilla Firefox
          </a>
        </li>
        <li>
          <a href="https://support.apple.com/es-es/105082" target="_blank" rel="noreferrer">
            Safari
          </a>
        </li>
        <li>
          <a
            href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
            target="_blank"
            rel="noreferrer"
          >
            Microsoft Edge
          </a>
        </li>
      </ul>

      <h2>5. Más información</h2>
      <p>
        Para saber cómo tratamos tus datos personales, consulta la{" "}
        <Link to="/politica-de-privacidad">política de privacidad</Link>. Si tienes dudas, escríbenos
        a <a href="mailto:info@zenit3d.com">info@zenit3d.com</a>.
      </p>
    </LegalLayout>
  );
}

/* ───────────── Aviso legal ───────────── */
export function LegalNoticePage() {
  return (
    <LegalLayout title="Aviso legal">
      <p>
        En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la
        Información y de Comercio Electrónico (LSSI-CE), te informamos de los datos del titular de
        este sitio web.
      </p>

      <h2>1. Titular del sitio web</h2>
      <Titular />
      <p>
        <strong>Inscripción registral</strong> (si procede):{" "}
        <Todo>datos del Registro Mercantil</Todo>
      </p>

      <h2>2. Objeto</h2>
      <p>
        Este sitio web ofrece información sobre los servicios de topografía, láser escáner,
        catastro y registro, y vídeo y fotografía aérea de Zenit3D. El acceso es gratuito y supone
        aceptar estas condiciones de uso.
      </p>

      <h2>3. Propiedad intelectual e industrial</h2>
      <p>
        Los textos, imágenes, vídeos, planos, modelos, logotipos, marcas y el diseño de la web son
        de Zenit3D o se usan con autorización de sus titulares. No está permitida su reproducción,
        distribución o transformación sin permiso previo y por escrito, salvo para uso personal
        y no comercial.
      </p>

      <h2>4. Responsabilidad</h2>
      <p>
        Procuramos que la información sea exacta y esté actualizada, pero no garantizamos la
        ausencia de errores ni la disponibilidad ininterrumpida del sitio. El contenido es
        meramente informativo y no sustituye a un presupuesto o contrato. Zenit3D no se
        responsabiliza del uso que se haga de la información publicada.
      </p>

      <h2>5. Enlaces</h2>
      <p>
        La web puede incluir enlaces a sitios de terceros. No controlamos su contenido ni asumimos
        responsabilidad por él.
      </p>

      <h2>6. Protección de datos y cookies</h2>
      <p>
        Consulta la <Link to="/politica-de-privacidad">política de privacidad</Link> y la{" "}
        <Link to="/politica-de-cookies">política de cookies</Link>.
      </p>

      <h2>7. Legislación aplicable y jurisdicción</h2>
      <p>
        Este aviso se rige por la legislación española. Para cualquier controversia, las partes se
        someterán a los juzgados y tribunales que correspondan conforme a la normativa aplicable.
      </p>
    </LegalLayout>
  );
}
