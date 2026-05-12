import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Plus, Minus } from "lucide-react";

const services = [
  {
    n: "①",
    title: "Direction artistique & branding",
    body:
      "Concevoir l'identité visuelle de votre marque de A à Z. Logo, charte graphique, déclinaisons tous supports.",
    deliverables: ["Logo", "Charte", "Typography", "Iconographie"],
  },
  {
    n: "②",
    title: "Stratégie de communication digitale",
    body:
      "Définir votre positionnement, vos messages clés, votre présence sur les plateformes africaines et globales.",
    deliverables: ["Stratégie", "Editorial plan", "Campagnes"],
  },
  {
    n: "③",
    title: "Design graphique & print",
    body:
      "Affiches, publications, packaging, signalétique — le design qui fonctionne autant à Abidjan qu'à Paris.",
    deliverables: ["Print", "Affiches", "Packaging", "PLV"],
  },
  {
    n: "④",
    title: "Création artistique (commandes privées)",
    body:
      "Tableaux originaux, illustrations, murals. Œuvres sur commande pour collectionneurs et entreprises.",
    deliverables: ["Tableau", "Mural", "Tirage limité"],
  },
  {
    n: "⑤",
    title: "Conseil & accompagnement créatif",
    body:
      "Audit de votre image, recommandations actionnables, workshops créatifs pour vos équipes.",
    deliverables: ["Audit", "Workshop", "Roadmap"],
  },
];

const process = [
  { n: "01", t: "Découverte", b: "Comprendre vos enjeux, votre marché, vos ambitions et vos contraintes." },
  { n: "02", t: "Stratégie", b: "Définir un positionnement clair et une plateforme de marque actionnable." },
  { n: "03", t: "Création", b: "Concevoir, itérer et raffiner jusqu'à la justesse — pixel par pixel." },
  { n: "04", t: "Livraison", b: "Préparer les fichiers, accompagner le déploiement et suivre dans le temps." },
];

const Services = () => {
  const [open, setOpen] = useState<number | null>(0);
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <Navbar />
      <main className="bg-background page-transition">
        {/* HEADER */}
        <section className="pt-40 pb-20">
          <div className="liore-container">
            <p className="eyebrow mb-8">Services</p>
            <h1
              className="font-serif italic"
              style={{
                fontWeight: 300,
                fontSize: "clamp(44px, 7vw, 72px)",
                lineHeight: 1.05,
                letterSpacing: "-0.01em",
              }}
            >
              Ce que nous créons ensemble.
            </h1>
            <p
              className="mt-10"
              style={{
                fontFamily: "Elms Sans, sans-serif", fontSize: 16, fontWeight: 300,
                lineHeight: 1.8, color: "hsl(var(--body))", maxWidth: 560,
              }}
            >
              Cinq disciplines, une même exigence : créer des marques et des œuvres
              qui ont du sens — et qui marquent durablement.
            </p>
          </div>
        </section>

        {/* ACCORDION */}
        <section>
          <div className="liore-container">
            <div style={{ borderTop: "1px solid hsl(var(--hairline))" }}>
              {services.map((s, i) => {
                const isOpen = open === i;
                return (
                  <div key={s.title} style={{ borderBottom: "1px solid hsl(var(--hairline))" }}>
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="w-full flex items-center justify-between gap-6 py-8 md:py-10 text-left group"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-baseline gap-6">
                        <span
                          style={{
                            fontFamily: "Elms Sans, sans-serif", fontSize: 11, fontWeight: 400,
                            letterSpacing: "0.22em", color: "hsl(var(--muted-ink))",
                          }}
                        >
                          {s.n}
                        </span>
                        <h2
                          className="font-serif"
                          style={{
                            fontWeight: 300,
                            fontSize: "clamp(24px, 3vw, 32px)",
                            lineHeight: 1.1,
                            color: "hsl(var(--ink))",
                          }}
                        >
                          {s.title}
                        </h2>
                      </div>
                      <span
                        className="shrink-0 transition-colors"
                        style={{ color: isOpen ? "hsl(var(--gold))" : "hsl(var(--ink))" }}
                      >
                        {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                      </span>
                    </button>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateRows: isOpen ? "1fr" : "0fr",
                        transition: "grid-template-rows 400ms ease",
                      }}
                    >
                      <div style={{ overflow: "hidden" }}>
                        <div className="pb-10 md:pb-12 grid grid-cols-1 md:grid-cols-12 gap-8">
                          <p
                            className="md:col-span-7"
                            style={{
                              fontFamily: "Elms Sans, sans-serif", fontSize: 16, fontWeight: 300,
                              lineHeight: 1.8, color: "hsl(var(--body))", maxWidth: 560,
                            }}
                          >
                            {s.body}
                          </p>
                          <div className="md:col-span-5">
                            <div className="flex flex-wrap gap-2 mb-6">
                              {s.deliverables.map((d) => (
                                <span
                                  key={d}
                                  style={{
                                    border: "1px solid hsl(var(--hairline))",
                                    padding: "8px 14px",
                                    fontFamily: "Elms Sans, sans-serif", fontSize: 10,
                                    letterSpacing: "0.18em", textTransform: "uppercase",
                                    color: "hsl(var(--ink))",
                                  }}
                                >
                                  {d}
                                </span>
                              ))}
                            </div>
                            <Link
                              to="/contact"
                              style={{
                                fontFamily: "Elms Sans, sans-serif", fontSize: 11, fontWeight: 400,
                                letterSpacing: "0.2em", textTransform: "uppercase",
                                color: "hsl(var(--ink))",
                                borderBottom: "1px solid hsl(var(--gold))",
                                paddingBottom: 4,
                              }}
                            >
                              Discutons de votre projet →
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="section-y" style={{ background: "hsl(var(--surface))" }}>
          <div className="liore-container">
            <p className="eyebrow mb-12">Processus</p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              {process.map((p) => (
                <div key={p.n}>
                  <p
                    className="font-serif"
                    style={{
                      fontWeight: 300, fontSize: 80, lineHeight: 1,
                      color: "hsl(var(--hairline))",
                    }}
                  >
                    {p.n}
                  </p>
                  <h3
                    className="font-serif mt-6"
                    style={{ fontWeight: 400, fontSize: 24, color: "hsl(var(--ink))" }}
                  >
                    {p.t}
                  </h3>
                  <p
                    className="mt-3"
                    style={{
                      fontFamily: "Elms Sans, sans-serif", fontSize: 14, fontWeight: 300,
                      lineHeight: 1.7, color: "hsl(var(--body))",
                    }}
                  >
                    {p.b}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Services;
