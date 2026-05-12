import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-background border-t border-hairline mt-0">
      <div className="liore-container py-20 md:py-28">
        <p className="eyebrow mb-10">Studio · Abidjan</p>
        <h2 className="display-section mb-10 max-w-4xl">
          Créer du sens.<br />Marquer les esprits.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-12 border-t border-hairline">
          <div>
            <p className="eyebrow mb-3">Écrire</p>
            <a href="mailto:gauthier@ekouebla.com" className="font-serif text-xl">gauthier@ekouebla.com</a>
          </div>
          <div>
            <p className="eyebrow mb-3">Atelier</p>
            <p className="font-serif text-xl">Abidjan, Côte d'Ivoire</p>
          </div>
          <div>
            <p className="eyebrow mb-3">Suivre</p>
            <ul className="space-y-1 ui-text">
              <li><a href="https://instagram.com/" target="_blank" rel="noreferrer" className="hover:opacity-60 transition">Instagram</a></li>
              <li><a href="https://www.linkedin.com/in/gauthierekouebla/" target="_blank" rel="noreferrer" className="hover:opacity-60 transition">LinkedIn</a></li>
              <li><a href="https://www.behance.net/" target="_blank" rel="noreferrer" className="hover:opacity-60 transition">Behance</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-hairline">
        <div className="liore-container py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          <p>© {year} Gauthier Ékouébla — Tous droits réservés</p>
          <div className="flex gap-6">
            <Link to="/about" className="hover:text-ink transition">À propos</Link>
            <Link to="/contact" className="hover:text-ink transition">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
