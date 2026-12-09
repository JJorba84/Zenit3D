import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router";
import ContactLink from "../components/ContactLink";
import { getPost, posts, formatDate } from "../data/blog";

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = slug ? getPost(slug) : undefined;

  useEffect(() => {
    if (!post) return;
    const prevTitle = document.title;
    document.title = `${post.title} | Zenit3D`;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = post.metaDescription;
    window.scrollTo(0, 0);
    return () => {
      document.title = prevTitle;
    };
  }, [post]);

  if (!post) return <Navigate to="/blog" replace />;

  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <main className="post-page">
      <article>
        <header className="post-head">
          <nav className="post-crumb">
            <Link to="/blog">Blog</Link> – {post.category}
          </nav>
          <h1>{post.title}</h1>
          <p className="post-meta">
            <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readTime} de lectura
          </p>
          <p className="post-lead">{post.excerpt}</p>
        </header>
        <figure className="post-cover">
          <img src={post.image} alt={post.imageAlt} />
        </figure>

        <div className="post-body">
          {post.body.map((b, i) => {
            switch (b.type) {
              case "h2":
                return <h2 key={i}>{b.text}</h2>;
              case "h3":
                return <h3 key={i}>{b.text}</h3>;
              case "p":
                return <p key={i}>{b.text}</p>;
              case "ul":
                return (
                  <ul key={i}>
                    {b.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                );
              case "ol":
                return (
                  <ol key={i}>
                    {b.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ol>
                );
              case "img":
                return (
                  <figure className="post-fig" key={i}>
                    <img src={b.src} alt={b.alt} loading="lazy" />
                    {b.caption && <figcaption>{b.caption}</figcaption>}
                  </figure>
                );
              case "callout":
                return (
                  <aside className="post-callout" key={i}>
                    <strong>{b.title}</strong>
                    <p>{b.text}</p>
                  </aside>
                );
            }
          })}
        </div>

        <div className="post-cta">
          <p>¿Hablamos de tu proyecto?</p>
          <div>
            <ContactLink className="post-btn">Solicitar presupuesto</ContactLink>
            <Link className="post-service" to={post.service.to}>
              Ver servicio: {post.service.label} →
            </Link>
          </div>
        </div>
      </article>

      <section className="post-more">
        <h2>Sigue leyendo</h2>
        <div className="blog-grid blog-grid-2">
          {others.map((p) => (
            <Link className="blog-card blog-card-link" to={`/blog/${p.slug}`} key={p.slug}>
              <div>
                <img src={p.image} alt={p.imageAlt} />
              </div>
              <p>{p.category}</p>
              <h2>{p.title}</h2>
              <p>{p.excerpt}</p>
              <span className="blog-status">
                {formatDate(p.date)} · {p.readTime} de lectura
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
