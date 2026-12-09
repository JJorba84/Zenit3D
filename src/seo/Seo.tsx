import { useEffect } from "react";
import { useLocation } from "react-router";
import { posts } from "../data/blog";
import { headTags, resolveSeo, type BlogMeta } from "./seo";

const blogMeta: BlogMeta[] = posts.map((p) => ({
  slug: p.slug,
  category: p.category,
  title: p.title,
  description: p.metaDescription,
  date: p.date,
}));

/** Pone título, meta, Open Graph, Twitter, canonical y JSON-LD según la ruta actual. */
export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const head = document.head;
    // Quita las etiquetas anteriores (las del build llevan data-seo; las de Vite en desarrollo no)
    head
      .querySelectorAll(
        '[data-seo], meta[name="description"], meta[property^="og:"], meta[name^="twitter:"], link[rel="canonical"]',
      )
      .forEach((el) => el.remove());

    for (const t of headTags(resolveSeo(pathname, blogMeta))) {
      if (t.tag === "title") {
        document.title = t.text;
        const el = document.createElement("title");
        el.dataset.seo = "";
        el.textContent = t.text;
        head.querySelector("title:not([data-seo])")?.remove();
        head.appendChild(el);
        continue;
      }
      const el = document.createElement(t.tag);
      el.setAttribute("data-seo", "");
      for (const [k, v] of Object.entries(t.attrs)) el.setAttribute(k, v);
      if (t.tag === "script") el.textContent = t.text;
      head.appendChild(el);
    }
  }, [pathname]);

  return null;
}
