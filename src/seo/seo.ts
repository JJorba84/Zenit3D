/**
 * SEO de Zenit3D — módulo compartido.
 * Lo usan la web (Seo.tsx, al navegar) y el build (vite.config.ts, que genera un HTML
 * por ruta con las etiquetas ya dentro para buscadores y redes sociales).
 * No debe importar imágenes ni componentes.
 */

export const SITE = {
  url: "https://zenit3d.com",
  name: "Zenit3D",
  locale: "es_ES",
  lang: "es-ES",
  image: "/og-default.jpg",
  imageWidth: 1200,
  imageHeight: 630,
  imageAlt: "Zenit3D, topografía avanzada con drones y láser escáner",
  logo: "/logo.png",
  email: "info@zenit3d.com",
  phone: "+34644264822",
  address: {
    street: "P.º de San Francisco de Sales, 1",
    postalCode: "28003",
    city: "Madrid",
    region: "Madrid",
    country: "ES",
  },
  sameAs: [
    "https://www.instagram.com/zenit3d_topografia/",
    "https://www.linkedin.com/company/zenit3d/",
    "https://www.youtube.com/@josejorbagarcia-puente5229",
  ],
  // Zonas de servicio: las mismas que en la ficha de Google Business Profile
  areaServed: [
    "Comunidad de Madrid",
    "Segovia",
    "Ávila",
    "Guadalajara",
    "Toledo",
    "Valladolid",
    "Salamanca",
    "Soria",
  ],
  // Horario de atención: el mismo que en la ficha de Google Business Profile
  hours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "20:00" },
    { days: ["Saturday"], opens: "09:00", closes: "15:00" },
  ],
  // Descripción general de la empresa (JSON-LD)
  about:
    "Zenit3D es un estudio de topografía avanzada en Madrid: topografía con drones, láser escáner 3D, catastro y registro, y vídeo y fotografía aérea.",
} as const;

export type PageKind = "home" | "about" | "blog" | "service" | "legal";

export type PageSeo = {
  title: string;
  description: string;
  kind: PageKind;
  /** Nombre corto para las migas de pan */
  crumb?: string;
  /** Solo servicios */
  serviceType?: string;
};

export type BlogMeta = {
  slug: string;
  category: string;
  title: string;
  description: string;
  date: string; // AAAA-MM-DD
};

export const staticPages: Record<string, PageSeo> = {
  "/": {
    kind: "home",
    title: "Zenit3D | Topografía Avanzada en Madrid",
    description:
      "Topografía avanzada en Madrid: drones, láser escáner 3D, catastro y registro, y vídeo aéreo. Datos precisos para cada proyecto.",
  },
  "/sobre-nosotros": {
    kind: "about",
    crumb: "Sobre nosotros",
    title: "Sobre nosotros | Zenit3D Madrid",
    description:
      "Conoce Zenit3D: más de 10 años de experiencia en proyectos de topografía, captura de realidad y fotogrametría con drones.",
  },
  "/blog": {
    kind: "blog",
    crumb: "Blog",
    title: "Blog de topografía, drones y láser escáner | Zenit3D",
    description:
      "Artículos sobre topografía con drones, nubes de puntos y BIM, Catastro y Registro, y planes de labores de canteras.",
  },
  "/servicios/fotogrametria-uav": {
    kind: "service",
    crumb: "Topografía Drone",
    serviceType: "Topografía con drones y fotogrametría",
    title: "Topografía con drones en Madrid | Zenit3D",
    description:
      "Topografía aérea de alta resolución: ortofotos, nubes de puntos, curvas de nivel y cálculo de volúmenes con precisión centimétrica.",
  },
  "/servicios/laser-escaner": {
    kind: "service",
    crumb: "Láser Escáner",
    serviceType: "Escaneado láser 3D",
    title: "Láser escáner 3D y BIM en Madrid | Zenit3D",
    description:
      "Captura milimétrica con láser escáner: nubes de puntos, modelos BIM y planos para arquitectura, patrimonio, industria y minería.",
  },
  "/servicios/catastro-registro": {
    kind: "service",
    crumb: "Catastro y Registro",
    serviceType: "Topografía para Catastro y Registro de la Propiedad",
    title: "Topografía para Catastro y Registro en Madrid | Zenit3D",
    description:
      "Estudio preciso del terreno: levantamientos, linderos y representación gráfica georreferenciada de fincas para Catastro y Registro.",
  },
  "/servicios/video-fotografia-drone": {
    kind: "service",
    crumb: "Vídeo y Fotografía Aérea",
    serviceType: "Vídeo y fotografía aérea con drones",
    title: "Vídeo y fotografía aérea con drones en Madrid | Zenit3D",
    description:
      "Servicio audiovisual aéreo para reportajes, avances de obra, inspecciones y patrimonio.",
  },
  "/politica-de-privacidad": {
    kind: "legal",
    crumb: "Política de privacidad",
    title: "Política de privacidad | Zenit3D",
    description:
      "Cómo trata Zenit3D tus datos personales: responsable, finalidad, derechos y conservación, conforme al RGPD y la LOPDGDD.",
  },
  "/politica-de-cookies": {
    kind: "legal",
    crumb: "Política de cookies",
    title: "Política de cookies | Zenit3D",
    description:
      "Qué cookies y almacenamiento local usa la web de Zenit3D, para qué sirven y cómo cambiar tu configuración.",
  },
  "/aviso-legal": {
    kind: "legal",
    crumb: "Aviso legal",
    title: "Aviso legal | Zenit3D",
    description: "Información legal del titular del sitio web de Zenit3D y condiciones de uso.",
  },
};

export type ResolvedSeo = {
  path: string;
  url: string;
  title: string;
  description: string;
  type: "website" | "article";
  noindex: boolean;
  page: PageSeo;
  post?: BlogMeta;
};

export function normalizePath(raw: string): string {
  let p = (raw || "/").split("#")[0].split("?")[0];
  if (!p.startsWith("/")) p = `/${p}`;
  if (p.length > 1) p = p.replace(/\/+$/, "");
  return p || "/";
}

export const absoluteUrl = (path: string) => (path === "/" ? `${SITE.url}/` : `${SITE.url}${path}`);

export function resolveSeo(rawPath: string, blog: BlogMeta[]): ResolvedSeo {
  const path = normalizePath(rawPath);
  const post = path.startsWith("/blog/")
    ? blog.find((b) => `/blog/${b.slug}` === path)
    : undefined;
  if (post) {
    return {
      path,
      url: absoluteUrl(path),
      title: `${post.title} | ${SITE.name}`,
      description: post.description,
      type: "article",
      noindex: false,
      post,
      page: { kind: "blog", title: post.title, description: post.description, crumb: post.title },
    };
  }
  const page = staticPages[path];
  if (page) {
    return { path, url: absoluteUrl(path), title: page.title, description: page.description, type: "website", noindex: false, page };
  }
  // Ruta desconocida: datos de la portada, sin indexar
  const home = staticPages["/"];
  return { path, url: absoluteUrl(path), title: home.title, description: home.description, type: "website", noindex: true, page: home };
}

/* ───────────── JSON-LD (schema.org) ───────────── */

const areaServed = () =>
  SITE.areaServed.map((name) => ({
    "@type": "AdministrativeArea",
    name,
    containedInPlace: { "@type": "Country", name: "España" },
  }));

export function buildJsonLd(r: ResolvedSeo): object {
  const orgId = `${SITE.url}/#organization`;
  const siteId = `${SITE.url}/#website`;
  const pageId = `${r.url}#webpage`;
  const image = `${SITE.url}${SITE.image}`;

  const organization = {
    "@type": "ProfessionalService",
    "@id": orgId,
    name: SITE.name,
    url: `${SITE.url}/`,
    description: SITE.about,
    logo: { "@type": "ImageObject", url: `${SITE.url}${SITE.logo}` },
    image,
    email: SITE.email,
    telephone: SITE.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      postalCode: SITE.address.postalCode,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      addressCountry: SITE.address.country,
    },
    sameAs: [...SITE.sameAs],
    areaServed: areaServed(),
    openingHoursSpecification: SITE.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [...h.days],
      opens: h.opens,
      closes: h.closes,
    })),
  };

  const website = {
    "@type": "WebSite",
    "@id": siteId,
    url: `${SITE.url}/`,
    name: SITE.name,
    inLanguage: SITE.lang,
    publisher: { "@id": orgId },
  };

  const pageType =
    r.page.kind === "about" ? "AboutPage" : r.page.kind === "blog" && !r.post ? "CollectionPage" : "WebPage";

  const webpage: Record<string, unknown> = {
    "@type": pageType,
    "@id": pageId,
    url: r.url,
    name: r.title,
    description: r.description,
    inLanguage: SITE.lang,
    isPartOf: { "@id": siteId },
    about: { "@id": orgId },
    primaryImageOfPage: { "@type": "ImageObject", url: image },
  };

  const graph: object[] = [organization, website, webpage];

  // Migas de pan
  if (r.path !== "/") {
    const items: { name: string; item: string }[] = [{ name: "Inicio", item: `${SITE.url}/` }];
    if (r.post) items.push({ name: "Blog", item: absoluteUrl("/blog") });
    items.push({ name: r.page.crumb ?? r.title, item: r.url });
    const crumbs = {
      "@type": "BreadcrumbList",
      "@id": `${r.url}#breadcrumb`,
      itemListElement: items.map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: it.name,
        item: it.item,
      })),
    };
    webpage.breadcrumb = { "@id": crumbs["@id"] };
    graph.push(crumbs);
  }

  // Servicio
  if (r.page.kind === "service") {
    graph.push({
      "@type": "Service",
      "@id": `${r.url}#service`,
      name: r.page.crumb,
      serviceType: r.page.serviceType,
      description: r.description,
      url: r.url,
      provider: { "@id": orgId },
      areaServed: areaServed(),
    });
  }

  // Artículo
  if (r.post) {
    graph.push({
      "@type": "BlogPosting",
      "@id": `${r.url}#article`,
      headline: r.post.title,
      description: r.post.description,
      articleSection: r.post.category,
      datePublished: r.post.date,
      dateModified: r.post.date,
      inLanguage: SITE.lang,
      image,
      mainEntityOfPage: { "@id": pageId },
      author: { "@id": orgId },
      publisher: { "@id": orgId },
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

/* ───────────── Etiquetas del <head> ───────────── */

export type HeadTag =
  | { tag: "title"; text: string }
  | { tag: "meta" | "link"; attrs: Record<string, string> }
  | { tag: "script"; attrs: Record<string, string>; text: string };

export function headTags(r: ResolvedSeo): HeadTag[] {
  const image = `${SITE.url}${SITE.image}`;
  const m = (attrs: Record<string, string>): HeadTag => ({ tag: "meta", attrs });
  const tags: HeadTag[] = [
    { tag: "title", text: r.title },
    m({ name: "description", content: r.description }),
  ];
  if (r.noindex) tags.push(m({ name: "robots", content: "noindex, follow" }));
  tags.push(
    { tag: "link", attrs: { rel: "canonical", href: r.url } },
    { tag: "link", attrs: { rel: "alternate", hreflang: "es", href: r.url } },
    // Open Graph
    m({ property: "og:type", content: r.type }),
    m({ property: "og:site_name", content: SITE.name }),
    m({ property: "og:locale", content: SITE.locale }),
    m({ property: "og:title", content: r.title }),
    m({ property: "og:description", content: r.description }),
    m({ property: "og:url", content: r.url }),
    m({ property: "og:image", content: image }),
    m({ property: "og:image:width", content: String(SITE.imageWidth) }),
    m({ property: "og:image:height", content: String(SITE.imageHeight) }),
    m({ property: "og:image:alt", content: SITE.imageAlt }),
  );
  if (r.post) {
    tags.push(
      m({ property: "article:published_time", content: r.post.date }),
      m({ property: "article:section", content: r.post.category }),
    );
  }
  tags.push(
    // Twitter / X
    m({ name: "twitter:card", content: "summary_large_image" }),
    m({ name: "twitter:title", content: r.title }),
    m({ name: "twitter:description", content: r.description }),
    m({ name: "twitter:image", content: image }),
    m({ name: "twitter:image:alt", content: SITE.imageAlt }),
    // JSON-LD
    {
      tag: "script",
      attrs: { type: "application/ld+json" },
      text: JSON.stringify(buildJsonLd(r)).replace(/</g, "\\u003c"),
    },
  );
  return tags;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** HTML de las etiquetas, para el prerenderizado del build */
export function headTagsHtml(r: ResolvedSeo): string {
  return headTags(r)
    .map((t) => {
      if (t.tag === "title") return `<title data-seo>${esc(t.text)}</title>`;
      const attrs = Object.entries(t.attrs)
        .map(([k, v]) => `${k}="${esc(v)}"`)
        .join(" ");
      if (t.tag === "script") return `<script data-seo ${attrs}>${t.text}</script>`;
      return `<${t.tag} data-seo ${attrs} />`;
    })
    .join("\n    ");
}
