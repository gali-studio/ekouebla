import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WorkCard from "@/components/WorkCard";
import { loireWorks } from "@/data/loireWorks";

const FILTERS = ["Tout", "Peinture", "Encre", "Éditions limitées"] as const;
type Filter = (typeof FILTERS)[number];

const Work = () => {
  const [active, setActive] = useState<Filter>("Tout");

  const filtered = useMemo(() => {
    if (active === "Tout") return loireWorks;
    if (active === "Peinture")
      return loireWorks.filter((w) => /peinture|acrylique/i.test(w.category));
    if (active === "Encre")
      return loireWorks.filter((w) => /encre/i.test(w.category));
    if (active === "Éditions limitées")
      return loireWorks.filter((w) => /\d+\/\d+/.test(w.edition));
    return loireWorks;
  }, [active]);

  return (
    <>
      <Navbar />
      <main className="bg-background page-transition">
        {/* Header */}
        <section className="pt-40 pb-16">
          <div className="liore-container">
            <p className="eyebrow mb-8">Galerie</p>
            <h1
              className="font-serif italic"
              style={{
                fontWeight: 300,
                fontSize: "clamp(48px, 8vw, 80px)",
                lineHeight: 1.02,
                letterSpacing: "-0.02em",
                color: "hsl(var(--ink))",
              }}
            >
              Travaux & Œuvres
            </h1>
            <p className="ui-text mt-6 max-w-xl" style={{ color: "hsl(var(--body))" }}>
              Catalogue des pièces récentes — peinture, encre et éditions
              limitées. Filtrer par médium ci-dessous.
            </p>
          </div>
        </section>

        {/* Filter pills + counter */}
        <section className="pb-12">
          <div className="liore-container flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-3">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setActive(f)}
                  data-active={active === f}
                  className="filter-pill"
                >
                  {f}
                </button>
              ))}
            </div>
            <p
              className="ui-text"
              style={{
                fontSize: 11, fontWeight: 300,
                color: "hsl(var(--muted-ink))",
                letterSpacing: "0.04em",
              }}
              aria-live="polite"
            >
              {filtered.length} œuvres — {filtered.filter((w) => w.status === "available").length} disponibles
            </p>
          </div>
        </section>

        <hr className="hairline" />

        {/* Masonry-ish grid */}
        <section className="section-y">
          <div className="liore-container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
              {filtered.map((w, i) => (
                <div
                  key={w.slug}
                  className="hero-fade-up"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <WorkCard work={w} size="small" />
                  <div className="flex items-baseline justify-between mt-3 pt-3 border-t border-hairline">
                    <span className="ui-text" style={{ fontSize: 12, color: "hsl(var(--body))" }}>
                      {w.priceLabel}
                    </span>
                    <span
                      className="ui-text uppercase"
                      style={{
                        fontSize: 9,
                        letterSpacing: "0.22em",
                        color: w.status === "sold" ? "hsl(var(--muted-ink))" : "hsl(var(--gold))",
                      }}
                    >
                      {w.status === "sold" ? "Vendu" : "Disponible"}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {filtered.length === 0 && (
              <p className="text-center ui-text text-muted-foreground py-20">
                Aucune œuvre dans cette catégorie pour l'instant.
              </p>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Work;
