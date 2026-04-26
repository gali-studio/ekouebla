import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { projects, formatEUR, formatXOF } from "@/data/projects";
import Navbar from "@/components/Navbar";
import FloatingNav from "@/components/FloatingNav";
import { ArrowLeft, ArrowRight } from "lucide-react";

const ProjectIndex = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const artwork = projects[activeIdx];

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 150);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeIdx]);

  const go = (delta: number) => {
    const next = (activeIdx + delta + projects.length) % projects.length;
    setActiveIdx(next);
  };

  return (
    <>
      <main className="min-h-screen bg-background page-transition">
        <Navbar />

        {/* Sélecteur d'œuvres */}
        <section className="pt-24 px-6 md:px-10">
          <div className="flex items-center gap-6 overflow-x-auto scrollbar-hide pb-4 border-b border-hairline">
            <span className="eyebrow shrink-0">Collection · {projects.length} œuvres</span>
            <div className="flex items-center gap-3">
              {projects.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => setActiveIdx(i)}
                  title={p.title}
                  aria-label={p.title}
                  className={`shrink-0 w-12 h-12 overflow-hidden border transition-all duration-300 ${
                    i === activeIdx
                      ? "border-foreground scale-110"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Hall + Info */}
        <section className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-0">
          {/* HALL — l'œuvre exposée */}
          <div className="hall-frame relative min-h-[70vh] lg:min-h-[calc(100vh-7rem)] flex items-center justify-center overflow-hidden">
            {/* Plinth lighting */}
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 30%, hsl(var(--hall-foreground) / 0.08) 0%, transparent 60%)",
              }}
            />

            <Link
              to={`/project/${artwork.id}`}
              key={artwork.id}
              className={`relative z-10 block w-[min(80%,560px)] aspect-[4/5] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] transition-all duration-700 ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <img
                src={artwork.images[0]}
                alt={artwork.title}
                className="w-full h-full object-cover"
                loading="eager"
              />
              {/* Caption plate */}
              <div className="absolute -bottom-12 left-0 right-0 text-center">
                <p className="text-[10px] uppercase tracking-[0.3em] text-hall-foreground/60">
                  Gauthier Ekoue-Bla — {artwork.year}
                </p>
                <p className="font-serif text-lg text-hall-foreground mt-1">{artwork.title}</p>
              </div>
            </Link>

            {/* Status badge */}
            <div className="absolute top-6 left-6 z-20">
              <span
                className={`text-[10px] uppercase tracking-[0.28em] px-3 py-1.5 border ${
                  artwork.status === "sold"
                    ? "border-hall-foreground/30 text-hall-foreground/50"
                    : "border-hall-foreground text-hall-foreground"
                }`}
              >
                {artwork.status === "sold" ? "Vendu" : artwork.status === "reserved" ? "Réservé" : "Disponible"}
              </span>
            </div>

            {/* Hall navigation */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
              <button
                onClick={() => go(-1)}
                aria-label="Œuvre précédente"
                className="w-10 h-10 flex items-center justify-center border border-hall-foreground/30 text-hall-foreground hover:bg-hall-foreground hover:text-hall transition-colors"
              >
                <ArrowLeft size={16} />
              </button>
              <span className="text-[10px] uppercase tracking-[0.28em] text-hall-foreground/60 px-3">
                {String(activeIdx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
              </span>
              <button
                onClick={() => go(1)}
                aria-label="Œuvre suivante"
                className="w-10 h-10 flex items-center justify-center border border-hall-foreground/30 text-hall-foreground hover:bg-hall-foreground hover:text-hall transition-colors"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* INFO PANEL — cartel d'exposition */}
          <aside className="bg-background border-l border-hairline">
            <div className="px-8 lg:px-12 py-10 border-b border-hairline">
              <p className="eyebrow mb-4">Série — {artwork.series}</p>
              <h1 className="display-serif text-5xl lg:text-6xl leading-[0.95]">{artwork.title}</h1>
              <p className="font-serif italic text-muted-foreground mt-3 text-lg">{artwork.year}</p>
            </div>

            <div className="grid grid-cols-2 px-8 lg:px-12 py-8 gap-y-6 border-b border-hairline">
              <div>
                <p className="eyebrow mb-1.5">Médium</p>
                <p className="text-sm">{artwork.medium}</p>
              </div>
              <div>
                <p className="eyebrow mb-1.5">Format</p>
                <p className="text-sm">{artwork.dimensions}</p>
              </div>
              <div>
                <p className="eyebrow mb-1.5">Édition</p>
                <p className="text-sm">{artwork.edition}</p>
              </div>
              <div>
                <p className="eyebrow mb-1.5">Artiste</p>
                <p className="text-sm">Gauthier Ekoue-Bla</p>
              </div>
            </div>

            <div className="px-8 lg:px-12 py-8 border-b border-hairline">
              <p className="eyebrow mb-3">Note de l'artiste</p>
              <p className="text-sm leading-relaxed text-foreground/85 font-serif italic">
                « {artwork.description} »
              </p>
            </div>

            <div className="px-8 lg:px-12 py-8 border-b border-hairline">
              <p className="eyebrow mb-3">Prix de vente</p>
              <p className="display-serif text-4xl">{formatEUR(artwork.priceEUR)}</p>
              <p className="text-sm text-muted-foreground mt-1">≈ {formatXOF(artwork.priceXOF)}</p>
              <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
                Livraison sécurisée · Certificat d'authenticité signé & numéroté
              </p>
            </div>

            <div className="px-8 lg:px-12 py-8 space-y-3">
              <Link
                to={`/project/${artwork.id}`}
                className="museum-btn w-full"
              >
                {artwork.status === "sold" ? "— Œuvre vendue —" : "Acquérir cette œuvre"}
              </Link>
              <Link to={`/project/${artwork.id}`} className="museum-btn-ghost w-full">
                Voir le détail
              </Link>
            </div>

            <div className="px-8 lg:px-12 py-6 border-t border-hairline space-y-2 text-xs text-muted-foreground">
              <p>🔒 Paiement sécurisé · Stripe</p>
              <p>📦 Emballage muséal · Assurance transport</p>
              <p>📜 Certificat d'authenticité signé & numéroté</p>
              <p>↩ Retour sous 14 jours</p>
            </div>
          </aside>
        </section>

        {/* Pied de page galerie */}
        <section className="px-6 md:px-10 py-12 border-t border-hairline">
          <p className="eyebrow mb-6">Toute la collection</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {projects.map((p, i) => (
              <button
                key={p.id}
                onClick={() => setActiveIdx(i)}
                className="group text-left"
              >
                <div className="aspect-[4/5] overflow-hidden bg-muted">
                  <img
                    src={p.images[0]}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="pt-3 flex items-baseline justify-between gap-3">
                  <p className="font-serif text-base">{p.title}</p>
                  <p className="text-xs text-muted-foreground">{p.year}</p>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{formatEUR(p.priceEUR)}</p>
              </button>
            ))}
          </div>
        </section>
      </main>
      <FloatingNav />
    </>
  );
};

export default ProjectIndex;
