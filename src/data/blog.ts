import droneUav from "../assets/photos/drone-uav.jpg";
import fotogrametriaMapa from "../assets/photos/fotogrametria-mapa.png";
import nubePuntos from "../assets/photos/nube-puntos.jpg";
import orto2 from "../assets/photos/orto-2.jpg";
import mdtDem from "../assets/photos/mdt-dem.jpg";
import curvasPlano from "../assets/photos/curvas-nivel-plano.jpg";
import calculoVolumenes from "../assets/photos/calculo-volumenes.jpg";
import calculoPlano from "../assets/photos/calculo-plano.jpg";
import lsArqBim from "../assets/photos/ls-arq-bim.jpg";
import lsArqPlanos from "../assets/photos/ls-arq-planos.jpg";
import lsIndNube from "../assets/photos/ls-ind-nube.jpg";
import lsIndBim from "../assets/photos/ls-ind-bim.jpg";
import lsIndRender from "../assets/photos/ls-ind-render.jpg";
import laserEscaner from "../assets/photos/laser-escaner.jpg";
import estacionTotal from "../assets/photos/estacion-total.jpg";
import catastroMesa from "../assets/photos/catastro-mesa.jpg";
import lsMinBancos from "../assets/photos/ls-min-bancos.jpg";
import lsMinDem from "../assets/photos/ls-min-dem.jpg";

export type Block =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "img"; src: string; alt: string; caption?: string }
  | { type: "callout"; title: string; text: string };

export type Post = {
  slug: string;
  category: string;
  /** Ruta de la página de servicio relacionada */
  service: { label: string; to: string };
  title: string;
  excerpt: string;
  /** Descripción para buscadores (≈155 caracteres) */
  metaDescription: string;
  date: string; // AAAA-MM-DD
  readTime: string;
  image: string;
  imageAlt: string;
  body: Block[];
};

export const posts: Post[] = [
  /* ───────────── 4 · Canteras (noviembre 2026) ───────────── */
  {
    slug: "plan-de-labores-canteras-drones",
    category: "Minería y canteras",
    service: { label: "Topografía con drones", to: "/servicios/fotogrametria-uav" },
    title: "Plan de labores de una cantera: cómo ayudan los drones a prepararlo",
    excerpt:
      "Volúmenes extraídos, estado de los bancos y planos al día: qué aporta un levantamiento con dron al plan de labores anual y por qué es más seguro y rápido.",
    metaDescription:
      "Plan de labores anual de canteras: qué necesita de la topografía y cómo un levantamiento con dron aporta planos, volúmenes y control de bancos con más seguridad y rapidez.",
    date: "2026-11-19",
    readTime: "7 min",
    image: lsMinBancos,
    imageAlt: "Modelo digital de elevaciones de una cantera con bancos y taludes",
    body: [
      {
        type: "p",
        text: "Si explotas una cantera, sabes que cada año toca preparar el plan de labores: el documento en el que cuentas a la administración minera qué vas a extraer, dónde y cómo durante los próximos doce meses. Y sabes también que casi todo lo que hay que justificar —planos, volúmenes, estado de los frentes— depende de una buena topografía.",
      },
      {
        type: "p",
        text: "En este artículo te explicamos, sin tecnicismos, qué papel juega la topografía en el plan de labores y por qué cada vez más explotaciones levantan sus canteras con drones.",
      },
      { type: "h2", text: "Qué es el plan de labores y quién tiene que presentarlo" },
      {
        type: "p",
        text: "El plan de labores es una obligación anual para los titulares de derechos mineros (canteras, graveras y otras explotaciones a cielo abierto incluidas). Su base es el Reglamento General para el Régimen de la Minería, y la administración de cada comunidad autónoma aprueba su propio modelo oficial y sus plazos. Por eso lo primero es siempre consultar el modelo y el calendario de tu comunidad: no son iguales en todas partes, y algunas fijan la presentación en el mes de enero.",
      },
      { type: "h2", text: "Qué suele incluir (y dónde entra la topografía)" },
      {
        type: "p",
        text: "El contenido exacto depende del modelo de cada comunidad, pero casi siempre se pide algo parecido a esto:",
      },
      {
        type: "ul",
        items: [
          "Memoria de la actividad prevista y de lo realizado el año anterior.",
          "Planos topográficos actualizados del estado actual de la explotación.",
          "Previsión de avance de los frentes y de los volúmenes que se piensan extraer.",
          "Datos de reservas y de producción.",
          "Seguridad y salud, y plan de restauración del espacio afectado.",
        ],
      },
      {
        type: "p",
        text: "Fíjate en que los puntos centrales —plano actual, avance y volúmenes— son, en realidad, medidas. Y es justo donde un levantamiento bien hecho te ahorra tiempo y discusiones.",
      },
      {
        type: "img",
        src: lsMinDem,
        alt: "Modelo digital del terreno de una cantera con los bancos a distintas cotas",
        caption: "Modelo digital de una cantera: cada color es una cota, y los bancos se leen de un vistazo.",
      },
      { type: "h2", text: "Por qué el dron cambia las reglas del juego" },
      {
        type: "p",
        text: "Medir una cantera a pie, con estación total o con GPS punto a punto, es posible, pero lento y, en los frentes altos, arriesgado: hay que acercarse a taludes, acopios y zonas con maquinaria. Con un dron el equipo se queda en terreno seguro y el vuelo lo recorre todo desde arriba.",
      },
      {
        type: "ul",
        items: [
          "Más seguridad: nadie tiene que subir a los taludes ni caminar sobre los acopios para medirlos.",
          "Más rapidez: un vuelo cubre en una jornada lo que a pie llevaría varios días, sin parar la explotación.",
          "Más información: no son 200 puntos sueltos, sino millones de puntos que describen todo el terreno.",
          "Más comparabilidad: puedes repetir el vuelo cada trimestre o cada año con los mismos puntos de control y comparar fechas.",
          "Más precisión útil: con un receptor GNSS RTK y puntos de control en tierra, los resultados alcanzan una precisión adecuada para planos y cubicaciones.",
        ],
      },
      { type: "h2", text: "Qué recibes después del vuelo" },
      {
        type: "p",
        text: "Del mismo levantamiento salen todos los documentos que necesita tu plan de labores:",
      },
      {
        type: "ul",
        items: [
          "Ortofotografía de la cantera a alta resolución.",
          "Modelo digital del terreno y nube de puntos.",
          "Curvas de nivel y plano topográfico en CAD (DWG/DXF).",
          "Perfiles y secciones de los frentes y bancos.",
          "Cubicación de acopios y de huecos, con informe en PDF.",
        ],
      },
      {
        type: "img",
        src: calculoVolumenes,
        alt: "Cálculo de volúmenes de acopios sobre un modelo 3D de una explotación",
        caption: "Cálculo de volúmenes sobre el modelo 3D: la diferencia entre dos superficies es el material movido.",
      },
      { type: "h2", text: "Cómo se calcula el volumen extraído" },
      {
        type: "p",
        text: "Es más sencillo de lo que parece. Se levanta la cantera al principio del periodo y otra vez al final. Al restar las dos superficies, el programa da el volumen de material que ha salido (o que se ha acopiado). Es la base para cuadrar producción, ventas y avance real contra lo que prevé el plan.",
      },
      { type: "h2", text: "Así trabajamos: del vuelo al informe" },
      {
        type: "ol",
        items: [
          "Planificación del vuelo y coordinación con la explotación (voladuras, maquinaria, accesos).",
          "Colocación y medición de puntos de control con GNSS para que el modelo quede bien georreferenciado.",
          "Vuelo fotogramétrico con solape suficiente para reconstruir todos los frentes.",
          "Procesado de las imágenes: nube de puntos, modelo del terreno y ortofoto.",
          "Cálculo de volúmenes y entrega de planos e informe listos para anexar al plan de labores.",
        ],
      },
      {
        type: "callout",
        title: "¿Sustituye el dron al topógrafo?",
        text: "No. El dron es una herramienta, y los resultados valen lo que valen el control en tierra, el procesado y la revisión de quien los firma. Por eso combinamos el vuelo con medidas GNSS y un control de calidad antes de entregar nada.",
      },
      { type: "h2", text: "Consejos para sacarle partido" },
      {
        type: "ul",
        items: [
          "Haz un levantamiento de partida al inicio del año y otro al cierre: así tienes siempre los dos estados para comparar.",
          "Mantén los mismos puntos de control de un vuelo a otro; es lo que hace comparables los datos.",
          "Pide las coordenadas en el sistema oficial (ETRS89, proyección UTM) para que encajen con el resto de la documentación.",
          "Guarda las nubes de puntos: son un histórico de la cantera que vale mucho más que el plano de un año concreto.",
        ],
      },
      { type: "h2", text: "Preguntas frecuentes" },
      { type: "h3", text: "¿Cada cuánto conviene volar una cantera?" },
      {
        type: "p",
        text: "Como mínimo, al inicio y al cierre del año del plan de labores. Muchas explotaciones vuelan cada trimestre o cada mes para controlar acopios y producción.",
      },
      { type: "h3", text: "¿Hay que parar la actividad para volar?" },
      {
        type: "p",
        text: "Normalmente no. Se coordina el vuelo con la dirección de la explotación para evitar voladuras y zonas de trabajo puntuales.",
      },
      { type: "h3", text: "¿Qué precisión se consigue?" },
      {
        type: "p",
        text: "Depende del vuelo, de la cámara y de los puntos de control, pero con un trabajo bien planificado se obtienen resultados centimétricos, más que suficientes para planos y cubicaciones de una cantera.",
      },
      { type: "h3", text: "¿Sirve en terrenos con vegetación o polvo?" },
      {
        type: "p",
        text: "En frentes y bancos sin vegetación el resultado es excelente. Donde hay mucha vegetación puede ser mejor completar con otras técnicas, como el láser o la topografía convencional.",
      },
      {
        type: "p",
        text: "Si tienes que preparar el plan de labores de este año, cuéntanos tu cantera y te proponemos un levantamiento a medida.",
      },
    ],
  },

  /* ───────────── 3 · Catastro y registro (octubre 2026) ───────────── */
  {
    slug: "catastro-registro-realidad-fisica-parcela",
    category: "Catastro y Registro",
    service: { label: "Catastro y Registro", to: "/servicios/catastro-registro" },
    title: "Catastro, Registro y realidad física: qué hacer cuando tu parcela no cuadra",
    excerpt:
      "La superficie de tu escritura no coincide con la del Catastro ni con lo que mides en el campo. Te contamos por qué pasa, qué dice la ley y cómo ayuda un levantamiento topográfico.",
    metaDescription:
      "¿La superficie de tu parcela no coincide entre Catastro, Registro y terreno? Te explicamos por qué ocurre, cuándo hace falta una representación gráfica georreferenciada y cómo ayuda un topógrafo.",
    date: "2026-10-08",
    readTime: "8 min",
    image: estacionTotal,
    imageAlt: "Topógrafo con estación total junto a un muro de piedra que marca el lindero de una finca",
    body: [
      {
        type: "p",
        text: "Compras una finca de 5.000 m². En el Registro pone 5.000, en el Catastro pone 4.600 y, cuando la mides, te salen 5.230. ¿Quién tiene razón? Es una de las situaciones que más se repiten cuando se compra, se hereda o se divide una propiedad, y tiene solución. Vamos por partes.",
      },
      { type: "h2", text: "Catastro y Registro: dos instituciones, dos funciones" },
      {
        type: "p",
        text: "Mucha gente piensa que son lo mismo, pero no lo son:",
      },
      {
        type: "ul",
        items: [
          "El Catastro Inmobiliario es un registro administrativo, dependiente de Hacienda, que describe los inmuebles con fines fiscales: cuánto se paga de IBI, por ejemplo.",
          "El Registro de la Propiedad es un registro jurídico: dice de quién es una finca y con qué cargas, y protege a quien la compra.",
        ],
      },
      {
        type: "p",
        text: "Cada uno tiene su propia descripción de la finca, hecha en momentos distintos y con métodos distintos. Por eso es normal que las superficies, los linderos o la forma no coincidan, y a veces tampoco con la realidad.",
      },
      { type: "h2", text: "Qué cambió con la Ley 13/2015" },
      {
        type: "p",
        text: "Desde el 1 de noviembre de 2015, la reforma de la Ley Hipotecaria y de la Ley del Catastro busca que ambas instituciones se coordinen. La idea es que la descripción de la finca en el Registro pueda ir acompañada de su representación gráfica georreferenciada: un plano con coordenadas reales de los vértices de la parcela.",
      },
      {
        type: "p",
        text: "Cuando la finca está coordinada con el Catastro, se presumen ciertos, a todos los efectos legales, los datos de ubicación, delimitación y superficie de esa representación gráfica. Es una gran ventaja: menos dudas con los vecinos y más seguridad al vender o hipotecar.",
      },
      {
        type: "img",
        src: catastroMesa,
        alt: "Plano parcelario, certificación y documentación sobre una mesa de trabajo",
        caption: "Escritura, nota simple, certificación catastral y plano: los tres documentos tienen que contar lo mismo.",
      },
      { type: "h2", text: "¿Y si no estoy de acuerdo con el plano del Catastro?" },
      {
        type: "p",
        text: "Es donde entra la llamada representación gráfica alternativa. Si la cartografía catastral no refleja bien tu finca, puedes aportar al Registro un plano propio, elaborado por un técnico con medición en campo, que se tramita con los requisitos que fija la normativa (se presenta en formato GML, un fichero informático estandarizado, y debe validarse técnicamente).",
      },
      {
        type: "p",
        text: "En operaciones que reordenan los terrenos —segregaciones, agrupaciones, divisiones, parcelaciones— esa representación gráfica georreferenciada suele ser obligatoria para poder inscribir.",
      },
      { type: "h2", text: "Cuándo te conviene un levantamiento topográfico" },
      {
        type: "ul",
        items: [
          "Vas a comprar o vender una finca y quieres saber qué superficie tiene de verdad.",
          "Tienes una herencia y hay que dividir o adjudicar terrenos.",
          "Quieres segregar, agrupar o parcelar.",
          "Hay discrepancia entre escritura, Catastro y terreno.",
          "Tienes dudas con un lindero o un vecino ha movido (o crees que ha movido) un muro o una valla.",
          "Necesitas una licencia o un proyecto y piden la parcela bien definida.",
        ],
      },
      { type: "h2", text: "Cómo trabajamos, paso a paso" },
      {
        type: "ol",
        items: [
          "Estudiamos tus documentos: escritura, nota simple registral y certificación catastral descriptiva y gráfica.",
          "Visitamos la finca y medimos en campo con GNSS de precisión (RTK) y estación total. En fincas grandes, un dron acelera mucho el trabajo.",
          "Comparamos lo medido con la cartografía catastral y con la descripción registral.",
          "Preparamos el plano y la documentación técnica, incluido el fichero GML cuando hace falta.",
          "Te acompañamos en la tramitación con tu notario, registrador o abogado y, si procede, con el Catastro.",
        ],
      },
      {
        type: "img",
        src: calculoPlano,
        alt: "Plano topográfico con la parcela y sus coordenadas",
        caption: "Del trabajo de campo sale el plano con las coordenadas reales de los vértices de tu parcela.",
      },
      { type: "h2", text: "Qué puede pasar durante el procedimiento" },
      {
        type: "p",
        text: "Si la diferencia es pequeña, a veces basta con una rectificación. Si es mayor, o si el nuevo plano afecta a terrenos de los vecinos, el procedimiento puede incluir la notificación a los colindantes, para que puedan alegar lo que consideren. Los plazos y los trámites dependen de cada caso, por eso conviene empezar con tiempo, sobre todo si hay una compraventa con fecha.",
      },
      {
        type: "callout",
        title: "Un apunte importante",
        text: "Somos topógrafos, no abogados. Nos ocupamos de medir, dibujar y documentar tu finca con precisión; las decisiones jurídicas son cosa de tu notario, tu registrador o tu abogado. Trabajamos de la mano con ellos para que todo encaje.",
      },
      { type: "h2", text: "Consejos antes de comprar una finca" },
      {
        type: "ul",
        items: [
          "Pide la nota simple del Registro y la certificación catastral descriptiva y gráfica.",
          "Compara la superficie y la forma de ambos documentos entre sí y con lo que ves.",
          "Si no coinciden, pide un levantamiento antes de firmar, no después.",
          "Habla con los colindantes: un acuerdo amistoso sobre los linderos ahorra muchos problemas.",
        ],
      },
      { type: "h2", text: "Preguntas frecuentes" },
      { type: "h3", text: "¿Qué es una representación gráfica georreferenciada?" },
      {
        type: "p",
        text: "Es el plano de tu finca expresado en coordenadas reales (en España, ETRS89). Permite situarla con exactitud sobre la cartografía y compararla con la del Catastro.",
      },
      { type: "h3", text: "¿Qué es un archivo GML?" },
      {
        type: "p",
        text: "Es un formato informático estándar con la geometría de la parcela. Es el que se utiliza para intercambiar la información gráfica entre el técnico, el Catastro y el Registro.",
      },
      { type: "h3", text: "¿Cuánto tarda y cuánto cuesta?" },
      {
        type: "p",
        text: "Depende del tamaño de la finca, de su accesibilidad y de lo complejo que sea el caso. Cuéntanos tu situación y te damos un presupuesto sin compromiso.",
      },
      { type: "h3", text: "¿Puedo corregir yo mismo la superficie en el Catastro?" },
      {
        type: "p",
        text: "En algunos casos sí, pero cuando el cambio afecta a la delimitación o a los vecinos conviene que lo respalde un levantamiento topográfico con plano y coordenadas.",
      },
      {
        type: "p",
        text: "¿Tu finca no cuadra? Escríbenos y la revisamos contigo.",
      },
    ],
  },

  /* ───────────── 2 · Nube de puntos a BIM (junio 2026) ───────────── */
  {
    slug: "de-la-nube-de-puntos-al-modelo-bim-as-built",
    category: "Láser Escáner 3D",
    service: { label: "Láser Escáner", to: "/servicios/laser-escaner" },
    title: "De la nube de puntos al modelo BIM As-Built",
    excerpt:
      "Cómo una captura milimétrica con láser escáner reduce la incertidumbre al proyectar sobre edificios e instalaciones existentes.",
    metaDescription:
      "Qué es un modelo BIM As-Built y cómo se crea a partir de una nube de puntos de láser escáner: proceso Scan-to-BIM, niveles de detalle, entregables y ventajas.",
    date: "2026-06-09",
    readTime: "7 min",
    image: lsArqBim,
    imageAlt: "Modelo BIM de un edificio existente con la nube de puntos superpuesta",
    body: [
      {
        type: "p",
        text: "Imagina que te encargan reformar un edificio de los años setenta. Los planos que existen no coinciden con lo que hay: faltan tabiques, los forjados no están a la altura que dicen y nadie sabe dónde está esa viga. Proyectar así es jugar a adivinar. La alternativa es partir de la realidad: escanear el edificio y construir su modelo BIM As-Built.",
      },
      { type: "h2", text: "Qué es una nube de puntos" },
      {
        type: "p",
        text: "El láser escáner mide, en pocos minutos, millones de puntos de las superficies que lo rodean, cada uno con sus coordenadas 3D y, normalmente, su color. Al unirlos aparece una réplica geométrica del lugar con precisión milimétrica: paredes, techos, tuberías, estructuras y hasta el mobiliario.",
      },
      {
        type: "p",
        text: "La nube de puntos ya es muy útil por sí sola: se puede medir directamente sobre ella, hacer secciones y plantas, o enviarla al equipo de proyecto para que trabaje con datos reales.",
      },
      { type: "h2", text: "Qué es un modelo BIM As-Built" },
      {
        type: "p",
        text: "BIM (Building Information Modeling) es una forma de trabajar con modelos 3D inteligentes: cada elemento, como un muro, un pilar o una tubería, sabe qué es y tiene sus datos asociados. As-Built significa «tal como está construido». Un modelo BIM As-Built es, por tanto, el modelo digital de lo que existe de verdad, no de lo que decía el proyecto original.",
      },
      {
        type: "img",
        src: lsIndNube,
        alt: "Nube de puntos de una instalación industrial coloreada por intensidad",
        caption: "1 · La nube de puntos captura la instalación tal como está…",
      },
      {
        type: "img",
        src: lsIndBim,
        alt: "Modelo 3D de la misma instalación industrial en gris",
        caption: "2 · …se modela, elemento a elemento, sobre la nube…",
      },
      {
        type: "img",
        src: lsIndRender,
        alt: "Visualización renderizada de la instalación industrial modelada",
        caption: "3 · …y el resultado puede visualizarse y usarse para proyectar.",
      },
      { type: "h2", text: "El proceso Scan-to-BIM, paso a paso" },
      {
        type: "ol",
        items: [
          "Planificación: acordamos contigo qué hay que escanear, para qué y con qué nivel de detalle. De esta decisión depende el presupuesto.",
          "Escaneo en campo: se colocan las posiciones del escáner con solape suficiente para que no quede ningún hueco.",
          "Registro y georreferenciación: las distintas posiciones se unen en una única nube, orientada en el sistema de coordenadas del proyecto.",
          "Limpieza y preparación: se eliminan elementos innecesarios (personas, vehículos, ruido) y se optimiza el archivo.",
          "Modelado: se dibujan los elementos del edificio en software BIM sobre la nube, con el nivel de detalle pactado.",
          "Control de calidad: se compara el modelo con la nube para comprobar que las desviaciones están dentro de la tolerancia.",
          "Entrega: modelo, planos y nube, en los formatos que necesites.",
        ],
      },
      { type: "h2", text: "El nivel de detalle: no todo hay que modelarlo" },
      {
        type: "p",
        text: "Un error frecuente es pedir «el modelo completo» sin más. Cuanto más detalle, más horas de modelado y más pesado el archivo. Lo sensato es definir el nivel de detalle (LOD) según el uso: para una reforma de fachada puede bastar el volumen y los huecos; para coordinar instalaciones hay que modelar cada conducto. Con una buena planificación pagas por lo que necesitas.",
      },
      {
        type: "img",
        src: lsArqPlanos,
        alt: "Planos de plantas, alzados y secciones generados a partir de un modelo BIM",
        caption: "Del modelo salen plantas, alzados y secciones siempre coherentes entre sí.",
      },
      { type: "h2", text: "Qué te llevas" },
      {
        type: "ul",
        items: [
          "Nube de puntos en formatos habituales como RCP o E57.",
          "Modelo BIM (RVT) y formato abierto IFC para compartirlo con cualquier equipo.",
          "Planos 2D en DWG y PDF: plantas, alzados y secciones.",
          "Un informe del control de calidad con las desviaciones respecto de la nube.",
        ],
      },
      { type: "h2", text: "Ventajas reales de partir de la realidad" },
      {
        type: "ul",
        items: [
          "Menos incertidumbre: proyectas sobre medidas reales, no sobre planos desactualizados.",
          "Menos visitas a obra y menos mediciones repetidas.",
          "Detectas conflictos entre instalaciones y estructura antes de ejecutar.",
          "Un único modelo compartido por arquitectura, ingeniería y obra.",
          "Una base documental para la gestión del edificio y para futuras reformas.",
          "Registro fiel de edificios de valor patrimonial.",
        ],
      },
      { type: "h2", text: "Y los drones, ¿qué pintan aquí?" },
      {
        type: "p",
        text: "Cada técnica tiene su terreno. El láser escáner terrestre es la mejor opción en interiores y en elementos con mucho detalle, por su densidad y precisión. La fotogrametría con dron es ideal para cubiertas, fachadas altas y entornos grandes, y se complementa muy bien con el escáner. Cuando hay vegetación o poca textura, los sensores LiDAR ayudan. Por eso, en muchos proyectos combinamos varias tecnologías.",
      },
      {
        type: "p",
        text: "Además, el BIM está cada vez más presente en la contratación pública y en los proyectos de rehabilitación: disponer de un modelo As-Built facilita cumplir con esas exigencias.",
      },
      { type: "h2", text: "Preguntas frecuentes" },
      { type: "h3", text: "¿Qué precisión tiene el escaneo?" },
      {
        type: "p",
        text: "El escáner mide con precisión milimétrica. La precisión final del modelo depende del nivel de detalle acordado y de la tolerancia que definamos contigo.",
      },
      { type: "h3", text: "¿Se pueden modelar elementos ocultos?" },
      {
        type: "p",
        text: "El escáner solo captura lo que ve. Lo que queda tras falsos techos o dentro de muros requiere catas o documentación adicional.",
      },
      { type: "h3", text: "¿Cuánto se tarda?" },
      {
        type: "p",
        text: "El escaneo en campo suele hacerse en una o pocas jornadas. El modelado es lo que más tiempo lleva y depende del tamaño del edificio y del nivel de detalle.",
      },
      { type: "h3", text: "¿Qué formatos entregáis?" },
      {
        type: "p",
        text: "Los que necesite tu equipo: RCP o E57 para la nube, RVT e IFC para el modelo, y DWG o PDF para los planos.",
      },
      {
        type: "p",
        text: "¿Tienes un edificio o una instalación que reformar? Cuéntanoslo y te proponemos el escaneo y el modelo que mejor encajan.",
      },
    ],
  },

  /* ───────────── 1 · Información de un levantamiento con drones (diciembre 2025) ───────────── */
  {
    slug: "informacion-levantamiento-con-drones",
    category: "Topografía Drone",
    service: { label: "Topografía con drones", to: "/servicios/fotogrametria-uav" },
    title: "Qué información puede obtenerse de un levantamiento con drones",
    excerpt:
      "Ortomosaicos, modelos digitales, nubes de puntos, curvas de nivel y volúmenes: una guía sencilla para entender cada entregable.",
    metaDescription:
      "Qué entregables da un levantamiento topográfico con dron: ortofoto, nube de puntos, modelo digital del terreno, curvas de nivel, planos y volúmenes. Para qué sirve cada uno.",
    date: "2025-12-04",
    readTime: "6 min",
    image: droneUav,
    imageAlt: "Operador pilotando un dron en un levantamiento topográfico en el campo",
    body: [
      {
        type: "p",
        text: "Si has oído hablar de topografía con drones pero no tienes claro qué recibes al final, este artículo es para ti. Un vuelo no es «una buena foto aérea»: es una fuente de datos de la que salen varios documentos, y cada uno sirve para algo distinto.",
      },
      { type: "h2", text: "Cómo funciona: fotos que se convierten en medidas" },
      {
        type: "p",
        text: "El dron recorre la zona siguiendo un plan de vuelo y toma cientos de fotografías con mucho solape entre ellas. Después, un procesado fotogramétrico identifica los mismos puntos en distintas fotos y calcula su posición en 3D. Al apoyar el modelo en puntos de control medidos con GNSS, todo queda a escala y georreferenciado: cada píxel y cada punto tiene coordenadas reales.",
      },
      {
        type: "img",
        src: fotogrametriaMapa,
        alt: "Plan de vuelo de un dron con las pasadas sobre un terreno",
        caption: "El vuelo se planifica por pasadas, con solape entre fotografías.",
      },
      { type: "h2", text: "Los entregables, uno por uno" },
      { type: "h3", text: "Nube de puntos" },
      {
        type: "p",
        text: "Cada píxel de las fotografías se convierte en un punto 3D, con densidades de cientos de puntos por metro cuadrado. Es el «esqueleto» del que salen casi todos los demás productos. Se entrega en formatos como LAS, E57 o RCS.",
      },
      {
        type: "img",
        src: nubePuntos,
        alt: "Nube de puntos 3D de un frente de cantera",
        caption: "Nube de puntos de un frente de cantera.",
      },
      { type: "h3", text: "Ortofotografía" },
      {
        type: "p",
        text: "Es una fotografía aérea sin deformaciones, como un mapa: puedes medir distancias y superficies directamente sobre ella. Las ortofotos pueden alcanzar una resolución de hasta 1 cm por píxel (GSD), según el vuelo.",
      },
      {
        type: "img",
        src: orto2,
        alt: "Ortofotografía de alta resolución de una plaza circular y edificios",
        caption: "Ortofoto: todo está a escala y se puede medir.",
      },
      { type: "h3", text: "Modelo digital del terreno" },
      {
        type: "p",
        text: "Si de la nube de puntos se quita lo que hay encima (vegetación, edificios, maquinaria), queda la forma del suelo: el modelo digital del terreno. Con él se calculan pendientes, volúmenes, perfiles y zonas inundables.",
      },
      {
        type: "img",
        src: mdtDem,
        alt: "Modelo digital del terreno coloreado por altura",
        caption: "Modelo digital del terreno: los colores representan la altura.",
      },
      { type: "h3", text: "Curvas de nivel y mapas topográficos" },
      {
        type: "p",
        text: "Gracias a la gran cantidad de información planimétrica y altimétrica de un vuelo, se generan planos y mapas topográficos con curvas de nivel y un alto nivel de detalle. Se entregan en CAD (DWG/DXF) y PDF para que tu equipo de proyecto trabaje con ellos.",
      },
      {
        type: "img",
        src: curvasPlano,
        alt: "Plano topográfico con curvas de nivel",
        caption: "Plano con curvas de nivel de pequeña equidistancia.",
      },
      { type: "h3", text: "Cálculos e informes" },
      {
        type: "p",
        text: "A partir de los datos capturados se calculan volúmenes de tierras, perfiles, secciones y alturas de objetos. Los informes dan información precisa para cada proyecto, desde acopios, rellenos y desmontes hasta planes de labores anuales para canteras.",
      },
      {
        type: "img",
        src: calculoVolumenes,
        alt: "Cálculo de volúmenes de acopios sobre un modelo 3D",
        caption: "Cálculo de volúmenes sobre el modelo 3D.",
      },
      { type: "h2", text: "¿Para qué proyectos sirve?" },
      {
        type: "ul",
        items: [
          "Obra civil y edificación: movimientos de tierra, replanteos y seguimiento.",
          "Minería y canteras: topografía periódica, volúmenes y planes de labores.",
          "Urbanismo y planeamiento: cartografía base y modelos del terreno.",
          "Catastro y propiedad: levantamientos de fincas y linderos.",
          "Medio ambiente y agricultura: pendientes, drenajes y control de cambios.",
          "Patrimonio e infraestructuras: documentación de cubiertas, fachadas y estructuras.",
        ],
      },
      { type: "h2", text: "Cuándo el dron no es la mejor opción" },
      {
        type: "p",
        text: "El dron es excelente en grandes superficies abiertas, pero tiene límites. Con vegetación muy densa, donde el suelo no se ve desde el aire, el láser (terrestre o aerotransportado) da mejores resultados. En interiores o en elementos con mucho detalle, el láser escáner terrestre es la herramienta adecuada. Lo importante es elegir la tecnología según el proyecto, y a menudo se combinan.",
      },
      { type: "h2", text: "Cómo es el proceso con nosotros" },
      {
        type: "ol",
        items: [
          "Nos cuentas qué necesitas y para qué lo vas a usar.",
          "Planificamos el vuelo y los puntos de control, y gestionamos lo necesario para volar con seguridad y conforme a la normativa.",
          "Medimos en campo y volamos; después procesamos los datos.",
          "Te entregamos los documentos en los formatos que usa tu equipo.",
        ],
      },
      { type: "h2", text: "Preguntas frecuentes" },
      { type: "h3", text: "¿Cuánto tarda un levantamiento con dron?" },
      {
        type: "p",
        text: "El vuelo suele resolverse en una jornada o menos. El procesado y la entrega dependen de la extensión y de los productos que necesites.",
      },
      { type: "h3", text: "¿Qué precisión tiene?" },
      {
        type: "p",
        text: "Con receptor GNSS RTK y puntos de control en tierra se obtienen resultados centimétricos. La precisión final depende de la altura de vuelo, la cámara y el control.",
      },
      { type: "h3", text: "¿Se puede volar en cualquier sitio?" },
      {
        type: "p",
        text: "No: hay zonas restringidas, como cerca de aeropuertos o núcleos urbanos, y condiciones meteorológicas límite. Nos ocupamos de comprobarlo y de tramitar las autorizaciones necesarias.",
      },
      { type: "h3", text: "¿Qué formatos recibo?" },
      {
        type: "p",
        text: "Nubes de puntos en LAS, E57 o RCS; ortofotos en GeoTIFF, JPG o KMZ; planos en CAD (DWG/DXF) y PDF; y modelos del terreno en GeoTIFF.",
      },
      {
        type: "p",
        text: "¿Tienes un proyecto en mente? Cuéntanoslo y te decimos qué vuelo y qué entregables encajan.",
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
