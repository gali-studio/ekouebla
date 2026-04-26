import { useState } from "react";
import { Link } from "react-router-dom";
import { projects, getSeries, formatEUR } from "@/data/projects";
import Navbar from "@/components/Navbar";
import FloatingNav from "@/components/FloatingNav";

const Collections = () => {
  const series = ["Toutes", ...getSeries()];
  const [active, setActive] = useState("Toutes");

  const filtered =
    active === "Toutes" ? projects : projects.filter((p) => p.series === active);

  return (
    <>
      <main className="min-h-screen bg-background page-transition">
        <Navbar />

        <section className="pt-32 pb-12 px-6 md:px-10 border-b border-hairline">
          <div className="max-w-6xl mx-auto">
            <p className="eyebrow mb-4">Catalogue raisonné</p>
            <h1 className="display-serif text-5xl md:text-7xl leading-[0.95]">
              Collections
            </h1>
            <p className="font-serif italic text-muted-foreground text-lg mt-4 max-w-2xl">
              Chaque œuvre appartient à une série — une recherche prolongée sur un
              motif, une matière, une question. Parcourez l'ensemble par série.
            </p>
          </div>
        </section>

        <section className="px-6 md:px-10 py-8 border-b border-hairline">
          <div className="flex flex-wrap gap-2 max-w-6xl mx-auto">
            {series.map((s) => (
              <button
                key={s}
                onClick={() => setActive(s)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.2em] border transition-colors ${
                  active === s
                    ? "bg-foreground text-background border-foreground"
                    : "bg-transparent text-foreground border-hairline hover:border-foreground"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </section>

        <section className="px-6 md:px-10 py-16">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filtered.map((p) => (
              <Link key={p.id} to={`/project/${p.id}`} className="group block">
                <div className="aspect-[4/5] overflow-hidden bg-muted">
                  <img
                    src={p.images[0]}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="pt-4 border-t border-hairline mt-4">
                  <p className="eyebrow">{p.series}</p>
                  <div className="flex items-baseline justify-between gap-3 mt-2">
                    <p className="font-serif text-xl">{p.title}</p>
                    <p className="text-xs text-muted-foreground">{p.year}</p>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{formatEUR(p.priceEUR)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <FloatingNav />
    </>
  );
};

export default Collections;
