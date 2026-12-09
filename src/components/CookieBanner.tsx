import { useEffect, useState } from "react";
import { Link } from "react-router";

const KEY = "zenit3d-cookie-consent";
const MAX_AGE = 365 * 24 * 60 * 60 * 1000; // se vuelve a preguntar a los 12 meses

export type Consent = { necessary: true; analytics: boolean; ts: number };

/** Lee la elección guardada (o null si no hay o ha caducado). */
export function getConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const c = JSON.parse(raw) as Consent;
    return Date.now() - c.ts > MAX_AGE ? null : c;
  } catch {
    return null;
  }
}

function saveConsent(analytics: boolean): Consent {
  const c: Consent = { necessary: true, analytics, ts: Date.now() };
  try {
    localStorage.setItem(KEY, JSON.stringify(c));
  } catch {
    /* sin almacenamiento disponible: la elección vale solo para esta visita */
  }
  // Los scripts opcionales (p. ej. analítica) deben escuchar este evento
  window.dispatchEvent(new CustomEvent("zenit3d:consent", { detail: c }));
  return c;
}

/** Reabre el panel de configuración (botón «Configurar cookies» del pie). */
export const openCookieSettings = () => window.dispatchEvent(new Event("zenit3d:open-cookies"));

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [panel, setPanel] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    if (!getConsent()) setVisible(true);
    const reopen = () => {
      setAnalytics(getConsent()?.analytics ?? false);
      setPanel(true);
      setVisible(true);
    };
    window.addEventListener("zenit3d:open-cookies", reopen);
    return () => window.removeEventListener("zenit3d:open-cookies", reopen);
  }, []);

  if (!visible) return null;

  const decide = (value: boolean) => {
    saveConsent(value);
    setVisible(false);
    setPanel(false);
  };

  return (
    <div className="cookie-banner" role="dialog" aria-modal="false" aria-labelledby="cookie-title">
      <h2 id="cookie-title">Cookies</h2>
      <p>
        Usamos almacenamiento técnico imprescindible para que la web funcione. Las cookies
        opcionales (analítica) solo se activarían con tu permiso. Puedes cambiar tu elección
        cuando quieras. Más información en la{" "}
        <Link to="/politica-de-cookies">política de cookies</Link>.
      </p>

      {panel && (
        <div className="cookie-options">
          <label className="cookie-option is-locked">
            <input type="checkbox" checked disabled />
            <span>
              <strong>Necesarias</strong>
              Recuerdan tu elección sobre cookies y permiten que la web funcione. Siempre activas.
            </span>
          </label>
          <label className="cookie-option">
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
            />
            <span>
              <strong>Analítica</strong>
              Estadísticas de uso para mejorar la web. Ahora mismo no usamos ninguna.
            </span>
          </label>
        </div>
      )}

      <div className="cookie-actions">
        <button type="button" className="cookie-btn" onClick={() => decide(false)}>
          Rechazar
        </button>
        {panel ? (
          <button type="button" className="cookie-btn" onClick={() => decide(analytics)}>
            Guardar selección
          </button>
        ) : (
          <button type="button" className="cookie-btn" onClick={() => setPanel(true)}>
            Configurar
          </button>
        )}
        <button type="button" className="cookie-btn is-primary" onClick={() => decide(true)}>
          Aceptar todas
        </button>
      </div>
    </div>
  );
}
