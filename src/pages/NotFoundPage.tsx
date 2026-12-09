import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <main className="post-page legal-page">
      <section className="post-head">
        <p className="post-crumb">Error 404</p>
        <h1>Página no encontrada.</h1>
        <p className="post-lead">
          La dirección que buscas no existe o ha cambiado de sitio. Puedes volver al inicio o
          escribirnos si necesitas ayuda.
        </p>
        <p style={{ marginTop: 28 }}>
          <Link className="post-btn" to="/">
            Volver al inicio
          </Link>
        </p>
      </section>
    </main>
  );
}
