# Zenit3D – web (React + Vite + Tailwind)

## Puesta en marcha
1. `npm install`
2. `npm run dev` (desarrollo) o `npm run build` (genera la carpeta `dist`, que es lo que se sube al servidor).

## Dónde está cada cosa
- `src/pages/` páginas (Home, Topografía Drone, servicios, Sobre Nosotros, Blog).
- `src/app/` rutas (`routes.tsx`) y estructura común (`SiteLayout.tsx`: cabecera, pie y formulario de contacto).
- `src/data/services.ts` textos de los servicios.
- `src/index.css` todos los estilos; los ajustes más recientes están al final del archivo.
- `src/assets/photos/` fotos; `src/assets/brand/` logos (PNG con transparencia); `src/assets/bg/` fondo de curvas de nivel.

## Pendiente
- Sustituir las imágenes de muestra de Unsplash (Servicios, Sobre Nosotros, Blog, `services.ts`) por fotos propias.
- Logos: sustituir los PNG por SVG definitivos.
- Páginas por hacer: Láser Escáner + BIM, Catastro y Registro, Vídeo + Fotografía Drone.
- El router usa `createBrowserRouter`: el servidor debe redirigir todas las rutas a `index.html`.

## Despliegue (GitHub + Cloudflare)

El repositorio está listo para Cloudflare Workers (Workers Builds), con `wrangler.jsonc` incluido:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Variable de entorno: `NODE_VERSION` = `22`

`wrangler.jsonc` publica la carpeta `dist` y redirige las rutas (`/blog/...`, `/servicios/...`) a la web, así que recargar una página no da 404.
Cada `git push` a `main` publica automáticamente. Dominio propio: Settings → Domains & Routes.

## Formulario de contacto
`worker/index.js` recibe el formulario (`/api/contacto`) y lo envía a info@zenit3d.com con Cloudflare Email Service, desde `formulario@web.zenit3d.com`. info@zenit3d.com tiene que estar verificada como dirección de destino en Cloudflare.
