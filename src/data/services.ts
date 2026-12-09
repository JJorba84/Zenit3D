export type ServiceApplication = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  focus: string[];
  outputs: string[];
};

export type ServiceHub = {
  slug: string;
  number: string;
  title: string;
  navTitle: string;
  subtitle: string;
  description: string;
  technology: string;
  technologyDescription: string;
  image: string;
  benefits: string[];
  deliverables: string[];
  scopes?: string[];
  applications?: ServiceApplication[];
  tone: "earth" | "ochre" | "slate" | "rose";
};

export const serviceHubs: Record<string, ServiceHub> = {
  fotogrametria: {
    slug: "fotogrametria-uav",
    number: "01",
    title: "Topografía Drone",
    navTitle: "Drones y grandes superficies",
    subtitle: "Medimos grandes extensiones desde el aire con precisión centimétrica.",
    description:
      "La fotogrametría UAV transforma una secuencia de imágenes aéreas en cartografía, modelos tridimensionales y mediciones fiables. Diseñamos cada vuelo según la extensión, la precisión requerida y el uso final de los datos.",
    technology: "Mavic 3 Enterprise RTK",
    technologyDescription:
      "Plataforma compacta de captura aérea con posicionamiento RTK y cámara mecánica, diseñada para misiones cartográficas eficientes y consistentes.",
    image:
      "https://images.unsplash.com/photo-1508444845599-5c89863b1c44?auto=format&fit=crop&w=1800&q=85",
    benefits: [
      "Cobertura rápida y homogénea de grandes superficies",
      "Captura segura en terrenos complejos o de difícil acceso",
      "Resultados con precisión centimétrica y trazabilidad",
    ],
    deliverables: [
      "Ortomosaicos métricos georreferenciados (GeoTIFF)",
      "Modelos Digitales del Terreno y Superficie (MDT / MDS)",
      "Curvas de nivel y mallas 3D texturizadas",
      "Informes de cubicación y cálculo de volúmenes",
    ],
    applications: [
      {
        slug: "levantamientos-grandes-superficies",
        title: "Levantamientos de grandes superficies",
        shortTitle: "Grandes superficies",
        description:
          "Adquisición de datos espaciales y cartografía aérea de alta precisión para grandes extensiones de terreno, fincas y deslindes.",
        image:
          "https://images.unsplash.com/photo-1782768189914-ca5c94a0f431?auto=format&fit=crop&w=1000&q=80",
        focus: [
          "Planificación de vuelo según orografía y resolución",
          "Apoyo terrestre y control de precisión",
          "Cobertura eficiente de fincas y grandes extensiones",
        ],
        outputs: ["Ortofotografía", "Modelo digital del terreno", "Cartografía CAD / GIS"],
      },
      {
        slug: "industria-energetica",
        title: "Industria energética",
        shortTitle: "Energía",
        description:
          "Inspección técnica y control visual con drones en parques fotovoltaicos, líneas de alta tensión e instalaciones energéticas.",
        image:
          "https://images.unsplash.com/photo-1770936994282-8811fb7129ac?auto=format&fit=crop&w=1000&q=80",
        focus: [
          "Documentación de activos sin detener la operación",
          "Revisión visual de zonas elevadas o extensas",
          "Trazabilidad espacial de incidencias",
        ],
        outputs: ["Reportaje georreferenciado", "Cartografía de activos", "Informe visual"],
      },
      {
        slug: "control-infraestructuras",
        title: "Control de infraestructuras",
        shortTitle: "Infraestructuras",
        description:
          "Auscultación periódica, seguimiento de obras lineales, carreteras y control de taludes o estructuras de difícil acceso.",
        image:
          "https://images.unsplash.com/photo-1782768189938-f7c69fd4fc07?auto=format&fit=crop&w=1000&q=80",
        focus: [
          "Campañas periódicas comparables",
          "Control de avance y geometría",
          "Captura segura en taludes y obras lineales",
        ],
        outputs: ["Modelos comparativos", "Perfiles y secciones", "Informes de evolución"],
      },
      {
        slug: "medio-ambiente",
        title: "Medio ambiente",
        shortTitle: "Medio ambiente",
        description:
          "Estudios ambientales, monitorización de espacios naturales, vegetación, cauces y evolución del territorio.",
        image:
          "https://images.unsplash.com/photo-1708589413325-f41ce2a0a9a3?auto=format&fit=crop&w=1000&q=80",
        focus: [
          "Monitorización no invasiva del territorio",
          "Lectura temporal de cambios ambientales",
          "Cartografía de vegetación y cauces",
        ],
        outputs: ["Ortofotografía multitemporal", "Modelos de superficie", "Mapas temáticos"],
      },
    ],
    tone: "ochre",
  },
  laser: {
    slug: "laser-escaner",
    number: "02",
    title: "Láser Escáner",
    navTitle: "Industria, arquitectura y patrimonio",
    subtitle: "Digitalizamos espacios y activos con precisión milimétrica.",
    description:
      "El escaneo láser registra millones de puntos en pocos minutos para construir una réplica geométrica fiable del entorno. Es la base precisa para documentar, proyectar, coordinar y conservar.",
    technology: "Leica RTC360",
    technologyDescription:
      "Escáner láser terrestre de alta velocidad con captura HDR y registro asistido en campo para reducir tiempos y mantener el control completo de la información.",
    image:
      "https://images.unsplash.com/photo-1682663810771-89d21838530f?auto=format&fit=crop&w=1800&q=85",
    benefits: [
      "Precisión milimétrica y registro exhaustivo de geometrías",
      "Captura rápida de espacios complejos",
      "Levantamiento sin interrumpir la actividad habitual",
    ],
    deliverables: [
      "Nubes de puntos indexadas (.E57, .LAS, .RCS)",
      "Modelos BIM As-Built (.RVT, .IFC)",
      "Planos 2D: plantas, alzados y secciones",
      "Recorridos virtuales y panorámicas 360°",
    ],
    applications: [
      {
        slug: "arquitectura",
        title: "Arquitectura",
        shortTitle: "Arquitectura",
        description:
          "Levantamientos de edificios y complejos arquitectónicos con precisión milimétrica.",
        image:
          "https://images.unsplash.com/photo-1682663810771-89d21838530f?auto=format&fit=crop&w=1000&q=80",
        focus: [
          "Geometría real antes de proyectar",
          "Captura de fachadas, interiores y cubiertas",
          "Base fiable para rehabilitación y reforma",
        ],
        outputs: ["Nube de puntos", "Planos 2D", "Modelo BIM As-Built"],
      },
      {
        slug: "patrimonio",
        title: "Patrimonio",
        shortTitle: "Patrimonio",
        description:
          "Registro digital no intrusivo para la conservación, estudio y restauración de monumentos y patrimonio histórico.",
        image:
          "https://images.unsplash.com/photo-1663068588887-90aaa810f903?auto=format&fit=crop&w=1000&q=80",
        focus: [
          "Documentación sin contacto",
          "Registro de geometrías singulares",
          "Archivo digital para conservación y análisis",
        ],
        outputs: ["Gemelo geométrico", "Ortoimágenes", "Planimetría de conservación"],
      },
      {
        slug: "ingenieria-civil",
        title: "Ingeniería civil",
        shortTitle: "Ingeniería civil",
        description:
          "Captura de datos para auscultación, control geométrico y análisis de infraestructuras y obras lineales.",
        image:
          "https://images.unsplash.com/photo-1745231029734-46d60aa20880?auto=format&fit=crop&w=1000&q=80",
        focus: [
          "Control dimensional de estructuras",
          "Comparación entre campañas",
          "Análisis de deformaciones y gálibos",
        ],
        outputs: ["Secciones y perfiles", "Mapas de desviaciones", "Modelo tridimensional"],
      },
      {
        slug: "industria-piping",
        title: "Industria y piping",
        shortTitle: "Industria + piping",
        description:
          "Escaneo 3D de plantas industriales, naves, tuberías y elementos mecánicos para entornos CAD/BIM.",
        image:
          "https://images.unsplash.com/photo-1635145613344-3e59b1e8afd0?auto=format&fit=crop&w=1000&q=80",
        focus: [
          "Captura en instalaciones complejas",
          "Coordinación de nuevas implantaciones",
          "Reducción de mediciones manuales en planta",
        ],
        outputs: ["Nube de puntos registrada", "Modelo CAD / BIM", "Isométricos y layouts"],
      },
      {
        slug: "mineria",
        title: "Minería",
        shortTitle: "Minería",
        description:
          "Levantamiento tridimensional de túneles, galerías y explotaciones subterráneas o a cielo abierto con control de deformaciones y taludes.",
        image:
          "https://images.unsplash.com/photo-1755377205271-37619eeabed2?auto=format&fit=crop&w=1000&q=80",
        focus: [
          "Captura de túneles y galerías",
          "Control de frentes, taludes y deformaciones",
          "Medición de volúmenes y evolución",
        ],
        outputs: ["Modelo 3D", "Secciones de control", "Informe volumétrico"],
      },
    ],
    tone: "slate",
  },
  catastro: {
    slug: "catastro-registro",
    number: "03",
    title: "Catastro y Registro",
    navTitle: "Parcelas y deslindes",
    subtitle: "Definimos la realidad física para aportar claridad jurídica.",
    description:
      "Medimos, analizamos y documentamos parcelas y fincas para resolver discrepancias, definir límites y preparar la información técnica necesaria en procedimientos catastrales y registrales.",
    technology: "Topografía de precisión",
    technologyDescription:
      "Combinamos GNSS RTK, estación total y consulta de fuentes oficiales para contrastar la realidad física, la representación catastral y la descripción registral.",
    image:
      "https://images.unsplash.com/photo-1628158088803-4200c2be52f1?auto=format&fit=crop&w=1800&q=85",
    benefits: [
      "Delimitación precisa y comprensible de la propiedad",
      "Documentación técnica adaptada a cada procedimiento",
      "Acompañamiento desde la medición hasta la entrega",
    ],
    deliverables: [
      "Levantamientos topográficos de parcelas y fincas rústicas o urbanas",
      "Tramitación de discrepancias en la Sede Electrónica del Catastro",
      "Deslindes y amojonamientos de propiedad",
      "Informes periciales topográficos y segregaciones",
    ],
    tone: "earth",
  },
  video: {
    slug: "video-fotografia-drone",
    number: "04",
    title: "Vídeo y Fotografía Aérea",
    navTitle: "Inspecciones y producción 4K",
    subtitle: "Documentamos desde el aire lo que desde tierra no se puede ver.",
    description:
      "La captura audiovisual con drone permite inspeccionar, documentar y comunicar activos y proyectos desde una perspectiva completa, segura y de alta resolución.",
    technology: "Captura aérea 4K",
    technologyDescription:
      "Planificamos cada operación según el entorno, el objetivo técnico y la narrativa visual para obtener material estable, detallado y listo para analizar o comunicar.",
    image:
      "https://images.unsplash.com/photo-1520870121499-7dddb6ccbcde?auto=format&fit=crop&w=1800&q=85",
    benefits: [
      "Acceso visual seguro a cubiertas y elementos elevados",
      "Documentación periódica y comparable de la obra",
      "Contenido técnico y corporativo de alta calidad",
    ],
    scopes: [
      "Inspección técnica visual de cubiertas e infraestructuras elevadas",
      "Reportajes audiovisuales corporativos y seguimiento de obras en 4K",
    ],
    deliverables: [
      "Vídeos editados en alta definición (4K)",
      "Galerías fotográficas de alta resolución para ingeniería y comunicación",
    ],
    tone: "rose",
  },
};

export const serviceList = [
  serviceHubs.fotogrametria,
  serviceHubs.laser,
  serviceHubs.catastro,
  serviceHubs.video,
];
