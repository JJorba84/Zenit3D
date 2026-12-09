import { useEffect } from "react";
import { Link } from "react-router";
import { posts, formatDate } from "../data/blog";

export default function BlogPage() {
  useEffect(() => {
    const prev = document.title;
    document.title = "Blog | Zenit3D";
    return () => {
      document.title = prev;
    };
  }, []);
  return (
    <main className="blog-page">
      <section className="blog-hero">
        <p className="eyebrow dark">Blog Zenit3D</p>
        <div>
          <h1>Notas de campo.</h1>
          <p>
            Tecnología, procesos y criterios para entender mejor la topografía, la captura de
            realidad y sus aplicaciones.
          </p>
        </div>
      </section>

      <section className="blog-grid blog-grid-2">
        {posts.map((post) => (
          <Link className="blog-card blog-card-link" to={`/blog/${post.slug}`} key={post.slug}>
            <div>
              <img src={post.image} alt={post.imageAlt} />
            </div>
            <p>{post.category}</p>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
            <span className="blog-status">
              {formatDate(post.date)} · {post.readTime} de lectura
            </span>
          </Link>
        ))}
      </section>
    </main>
  );
}
