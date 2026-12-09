import VideoFotografiaPage from "../pages/VideoFotografiaPage";
import CatastroRegistroPage from "../pages/CatastroRegistroPage";
import { createBrowserRouter, Navigate } from "react-router";
import SiteLayout from "./SiteLayout";
import HomePage from "../pages/HomePage";
import AboutPage from "../pages/AboutPage";
import BlogPage from "../pages/BlogPage";
import NotFoundPage from "../pages/NotFoundPage";
import BlogPostPage from "../pages/BlogPostPage";
import { PrivacyPage, CookiesPage, LegalNoticePage } from "../pages/LegalPages";
import ServiceHubPage from "../pages/ServiceHubPage";
import TopografiaDronePage from "../pages/TopografiaDronePage";
import LaserEscanerPage from "../pages/LaserEscanerPage";
import { serviceHubs } from "../data/services";

const uav = serviceHubs.fotogrametria;
const laser = serviceHubs.laser;

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SiteLayout,
    ErrorBoundary: NotFoundPage,
    children: [
      { index: true, Component: HomePage },
      { path: "servicios", element: <Navigate to="/#servicios" replace /> },
      { path: "contacto", element: <Navigate to="/#contacto" replace /> },
      { path: "sobre-nosotros", Component: AboutPage },
      { path: "blog", Component: BlogPage },
      { path: "blog/:slug", Component: BlogPostPage },
      { path: "politica-de-privacidad", Component: PrivacyPage },
      { path: "politica-de-cookies", Component: CookiesPage },
      { path: "aviso-legal", Component: LegalNoticePage },
      {
        path: "servicios/fotogrametria-uav",
        element: <TopografiaDronePage service={uav} />,
      },
      {
        path: "servicios/laser-escaner",
        element: <LaserEscanerPage service={laser} />,
      },
      {
        path: "servicios/catastro-registro",
        element: <CatastroRegistroPage service={serviceHubs.catastro} />,
      },
      {
        path: "servicios/video-fotografia-drone",
        element: <VideoFotografiaPage service={serviceHubs.video} />,
      },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
