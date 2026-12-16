import ArrowIcon from "../components/ArrowIcon";
import ContactLink from "../components/ContactLink";
import HomeContactSection from "../components/HomeContactSection";
import CookieBanner, { openCookieSettings } from "../components/CookieBanner";
import Seo from "../seo/Seo";
import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router";
import zenitLogoBlack from "../assets/brand/zenit3d-black.png";
import zenitLogoWhite from "../assets/brand/zenit3d-white.png";
import zenitStackedWhite from "../assets/brand/zenit3d-stacked-white.png";
import zenitStackedBlack from "../assets/brand/zenit3d-stacked-black.png";

const overlayHeaderPaths = new Set([
  "/",
  "/servicios/fotogrametria-uav",
  "/servicios/laser-escaner",
  "/servicios/catastro-registro",
  "/servicios/video-fotografia-drone",
]);

function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link className="logo" to="/" aria-label="Zenit3D, inicio">
      <img src={light ? zenitStackedWhite : zenitStackedBlack} alt="Zenit3D" />
    </Link>
  );
}

export default function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const cleanPath = location.pathname.length > 1 ? location.pathname.replace(/\/+$/, "") : location.pathname;
  const overlayHeader = overlayHeaderPaths.has(cleanPath);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
    if (location.hash) {
      window.setTimeout(() => {
        document.querySelector(location.hash)?.scrollIntoView({ behavior: "smooth" });
      }, 0);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location]);

  return (
    <div className="site-shell">
      <header
        className={[
          "site-header",
          "is-fixed",
          overlayHeader && !scrolled && !menuOpen ? "is-overlay" : "",
          scrolled || menuOpen ? "is-scrolled" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <Logo light={overlayHeader || scrolled || menuOpen} />
        <button
          className="menu-button"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"}>
          <Link to="/">Inicio</Link>
          <div className={servicesOpen ? "nav-services is-open" : "nav-services"}>
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onClick={() => setServicesOpen(!servicesOpen)}
            >
              Servicios
              <span aria-hidden="true">+</span>
            </button>
            <div className="services-dropdown" id="services-menu">
              <Link to="/servicios/fotogrametria-uav">Topografía Drone</Link>
              <Link to="/servicios/laser-escaner">Láser Escáner</Link>
              <Link to="/servicios/catastro-registro">Catastro y Registro</Link>
              <Link to="/servicios/video-fotografia-drone">Vídeo y Fotografía Aérea</Link>
            </div>
          </div>
          <Link to="/sobre-nosotros">Sobre Nosotros</Link>
          <Link to="/blog">Blog</Link>
          <ContactLink className="nav-cta" onNavigate={() => setMenuOpen(false)}>
            Contacto
            <ArrowIcon />
          </ContactLink>
        </nav>
      </header>

      {!overlayHeader && <div className="header-spacer" aria-hidden="true" />}

      <Seo />
      <Outlet />

      <HomeContactSection />

      <footer className="site-footer">
        <div className="footer-top">
          <Link className="footer-logo" to="/" aria-label="Zenit3D, inicio">
            <img src={zenitStackedWhite} alt="Zenit3D" />
          </Link>
        </div>

        <div className="footer-main">
          <address className="footer-contact">
            <a href="tel:+34644264822">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/></svg>
              <span>+34 644 264 822</span>
            </a>
            <a href="mailto:info@zenit3d.com">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg>
              <span>info@zenit3d.com</span>
            </a>
            <p>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>
              <span>
                P.º de San Francisco de Sales, 1
                <br />
                28003 Madrid
              </span>
            </p>
          </address>

          <div className="footer-column footer-services">
            <h3>Servicios</h3>
            <Link to="/servicios/fotogrametria-uav">Topografía Drone</Link>
            <Link to="/servicios/laser-escaner">Láser Escáner</Link>
            <Link to="/servicios/catastro-registro">Catastro y Registro</Link>
            <Link to="/servicios/video-fotografia-drone">Vídeo y Fotografía Aérea</Link>
          </div>

          <div className="footer-column footer-zenit">
            <h3>Zenit3D</h3>
            <Link to="/">Inicio</Link>
            <Link to="/sobre-nosotros">Sobre Nosotros</Link>
            <ContactLink>Contacto</ContactLink>
            <Link to="/blog">Blog</Link>
          </div>
        </div>

        <p className="footer-area">
          Con base en Madrid, trabajamos en toda España, sobre todo en la Comunidad de Madrid,
          Segovia, Ávila, Guadalajara, Toledo, Valladolid, Salamanca y Soria.
        </p>

        <div className="footer-social" aria-label="Redes sociales">
          <div>
            <a
              href="https://www.instagram.com/zenit3d_topografia/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 448 512" aria-hidden="true"><path d="M224.3 141a115 115 0 1 0 -.6 230 115 115 0 1 0 .6-230zm-.6 40.4a74.6 74.6 0 1 1 .6 149.2 74.6 74.6 0 1 1 -.6-149.2zm93.4-45.1a26.8 26.8 0 1 1 53.6 0 26.8 26.8 0 1 1 -53.6 0zm129.7 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM399 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" /></svg>
            </a>
            <a
              href="https://www.linkedin.com/company/zenit3d/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <svg viewBox="0 0 448 512" aria-hidden="true"><path d="M100.3 448l-92.9 0 0-299.1 92.9 0 0 299.1zM53.8 108.1C24.1 108.1 0 83.5 0 53.8 0 39.5 5.7 25.9 15.8 15.8s23.8-15.8 38-15.8 27.9 5.7 38 15.8 15.8 23.8 15.8 38c0 29.7-24.1 54.3-53.8 54.3zM447.9 448l-92.7 0 0-145.6c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7l0 148.1-92.8 0 0-299.1 89.1 0 0 40.8 1.3 0c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3l0 164.3-.1 0z" /></svg>
            </a>
            <a
              href="https://www.youtube.com/@josejorbagarcia-puente5229"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
            >
              <svg viewBox="0 0 576 512" aria-hidden="true"><path d="M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48.3-47.8 11.4-42.9 11.4-132.3 11.4-132.3s0-89.4-11.4-132.3zM232.2 337.6l0-162.4 142.7 81.2-142.7 81.2z" /></svg>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <nav aria-label="Legal">
            <Link to="/politica-de-privacidad">Política de privacidad</Link>
            <Link to="/politica-de-cookies">Política de cookies</Link>
            <Link to="/aviso-legal">Aviso legal</Link>
            <button type="button" onClick={openCookieSettings}>
              Configurar cookies
            </button>
          </nav>
          <p>© {new Date().getFullYear()} ZENIT3D</p>
          <ContactLink className="footer-cta">
            Pide presupuesto
            <ArrowIcon />
          </ContactLink>
        </div>
      </footer>

      <CookieBanner />
    </div>
  );
}
