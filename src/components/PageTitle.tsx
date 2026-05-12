import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const titles: Record<string, string> = {
  "/": "Gauthier Ekoue-Bla — Designer & Artist, Abidjan",
  "/work": "Travaux & Œuvres — Gauthier Ékouébla",
  "/about": "À propos — Gauthier Ekoue-Bla",
  "/services": "Services — Gauthier Ekoue-Bla",
  "/contact": "Contact — Gauthier Ekoue-Bla",
  "/gallery": "Galerie — Gauthier Ékouébla",
  "/collections": "Collections — Gauthier Ékouébla",
  "/expositions": "Expositions — Gauthier Ékouébla",
};

const PageTitle = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const base = titles[pathname];
    if (base) document.title = base;
    else if (pathname.startsWith("/work/")) document.title = "Œuvre — Gauthier Ékouébla";
    else document.title = "Gauthier Ekoue-Bla";
  }, [pathname]);
  return null;
};

export default PageTitle;
