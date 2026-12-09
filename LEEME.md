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
- Enlaces reales de redes sociales y formulario de contacto (ahora es solo visual; no envía nada).
- Páginas por hacer: Láser Escáner + BIM, Catastro y Registro, Vídeo + Fotografía Drone.
- El router usa `createBrowserRouter`: el servidor debe redirigir todas las rutas a `index.html`.

## Despliegue (GitHub + Cloudflare Pages)

1. Subir este proyecto a un repositorio de GitHub (rama `main`).
2. En Cloudflare: Workers & Pages → Create → Pages → Connect to Git → elegir el repositorio.
3. Ajustes de build:
   - Framework preset: Vite (o ninguno)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Variable de entorno: `NODE_VERSION` = `22`
4. `public/_redirects` hace que las rutas (`/blog/...`, `/servicios/...`) funcionen al recargar la página.
5. Dominio propio: Pages → Custom domains → añadir zenit3d.com.

Cada `git push` a `main` publica automáticamente.
