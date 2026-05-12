import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import CanvasArtwork from "@/components/CanvasArtwork";
import WorkCard from "@/components/WorkCard";
import Marquee from "@/components/Marquee";
import { loireWorks } from "@/data/loireWorks";
import { projects, formatEUR } from "@/data/projects";

const PALETTES = {
  warm: ["#1a0f07", "#c48050", "#f5edd8"] as [string, string, string],
  blue: ["#060c1a", "#2d6ccc", "#a8d0f8"] as [string, string, string],
  gold: ["#0d0a04", "#c9a020", "#f8f0c0"] as [string, string, string],
};

const Home = () => {
  const featured = projects.slice(0, 3);

  return (
    <>
      <Navbar />
      <main className="bg-background page-transition">
        {/* ═══ HERO ═══ */}
        <section className="relative min-h-screen flex items-center pt-28 pb-24 overflow-hidden">
          <div className="liore-container w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              {/* LEFT — text block (7/12) */}
              <div className="lg:col-span-7">
                <p className="eyebrow mb-10 hero-fade-left" style={{ animationDelay: "0ms" }}>
                  Designer & Artist — Abidjan, Côte d'Ivoire
                </p>

                <h1 style={{ lineHeight: 0.92, letterSpacing: "-0.02em" }}>
                  <span
                    className="block hero-reveal font-serif"
                    style={{
                      fontWeight: 300,
                      fontSize: "clamp(72px, 9vw, 130px)",
                      color: "hsl(var(--ink))",
                      animationDelay: "200ms",
                    }}
                  >
                    Créer du sens.
                  </span>
                  <span
                    className="block hero-reveal font-serif italic"
                    style={{
                      fontWeight: 300,
                      fontSize: "clamp(72px, 9vw, 130px)",
                      color: "hsl(var(--gold))",
                      animationDelay: "400ms",
                    }}
                  >
                    Marquer les esprits.
                  </span>
                </h1>

                <p
                  className="ui-text mt-10 hero-fade-up"
                  style={{
                    fontSize: "16px",
                    lineHeight: 1.75,
                    color: "hsl(var(--body))",
                    maxWidth: "440px",
                    animationDelay: "700ms",
                  }}
                >
                  Studio créatif à l'intersection de l'art, de la stratégie de
                  marque et du design digital. Abidjan — International.
                </p>

                <div
                  className="mt-12 flex flex-wrap items-center hero-fade-up"
                  style={{ gap: "16px", animationDelay: "900ms" }}
                >
                  <Link to="/work" className="btn-primary">Voir les travaux</Link>
                  <Link to="/contact" className="btn-ghost">Prendre contact</Link>
                </div>
              </div>

              {/* RIGHT — staggered artwork composition (5/12) */}
              <div className="lg:col-span-5 relative h-[520px] sm:h-[600px] lg:h-[640px]">
                {/* Large image — top right, translated DOWN */}
                <div
                  className="absolute right-0 top-0 w-[62%] hero-fade-up"
                  style={{
                    aspectRatio: "4 / 5",
                    transform: "translateY(60px)",
                    animationDelay: "500ms",
                  }}
                >
                  <div className="relative w-full h-full overflow-hidden group" data-cursor="hover">
                    <div className="w-full h-full transition-transform duration-700 group-hover:scale-[1.03]">
                      <CanvasArtwork palette={PALETTES.warm} seed={11} alt="Étude — palette chaude" />
                    </div>
                  </div>
                </div>

                {/* Medium image — bottom left, translated UP */}
                <div
                  className="absolute left-0 bottom-0 w-[52%] hero-fade-up"
                  style={{
                    aspectRatio: "1 / 1",
                    transform: "translateY(-20px)",
                    animationDelay: "750ms",
                  }}
                >
                  <div className="relative w-full h-full overflow-hidden group" data-cursor="hover">
                    <div className="w-full h-full transition-transform duration-700 group-hover:scale-[1.03]">
                      <CanvasArtwork palette={PALETTES.blue} seed={29} alt="Étude — palette bleue" />
                    </div>
                  </div>
                </div>

                {/* Decorative rotated quote */}
                <div
                  className="absolute hero-fade-up pointer-events-none"
                  style={{
                    right: "-8px",
                    bottom: "8%",
                    transform: "rotate(-90deg)",
                    transformOrigin: "right bottom",
                    animationDelay: "1100ms",
                  }}
                >
                  <span
                    className="font-serif italic whitespace-nowrap"
                    style={{
                      fontSize: "14px",
                      fontWeight: 400,
                      letterSpacing: "0.04em",
                      color: "hsl(var(--muted-ink))",
                    }}
                  >
                    — l'art comme stratégie
                  </span>
                </div>

                {/* Subtle accent canvas — gold palette mini */}
                <div
                  className="absolute left-[40%] top-[18%] w-[18%] hero-fade-up hidden sm:block"
                  style={{
                    aspectRatio: "3 / 4",
                    animationDelay: "950ms",
                    opacity: 0.85,
                  }}
                >
                  <div className="w-full h-full overflow-hidden">
                    <CanvasArtwork palette={PALETTES.gold} seed={47} alt="Étude — palette dorée" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 hero-fade-up"
            style={{ animationDelay: "1300ms" }}
          >
            <div
              className="scroll-bounce"
              style={{ width: "1px", height: "48px", background: "hsl(var(--hairline))" }}
            />
            <span
              className="ui-text uppercase"
              style={{
                fontSize: "9px",
                fontWeight: 400,
                letterSpacing: "0.28em",
                color: "hsl(var(--muted-ink))",
              }}
            >
              Scroll
            </span>
          </div>
        </section>

        <hr className="hairline" />

        {/* ═══ FEATURED WORK — Loire asymmetric grid ═══ */}
        <section className="section-y" style={{ background: "hsl(var(--background))" }}>
          <div className="liore-container">
            <div className="flex items-end justify-between mb-12 md:mb-16 gap-6">
              <p className="eyebrow">Travaux sélectionnés</p>
              <Link
                to="/work"
                className="ui-text uppercase"
                style={{
                  fontSize: 11,
                  fontWeight: 400,
                  letterSpacing: "0.18em",
                  color: "hsl(var(--ink))",
                  borderBottom: "1px solid hsl(var(--ink))",
                  paddingBottom: 2,
                }}
              >
                Voir tout →
              </Link>
            </div>

            <ScrollReveal stagger={120} className="grid grid-cols-12 gap-6 md:gap-10">
              {/* Row 1 */}
              <div className="col-span-12 md:col-span-8">
                <WorkCard work={loireWorks[0]} size="large" />
              </div>
              <div className="col-span-12 md:col-span-4 md:mt-24">
                <WorkCard work={loireWorks[1]} size="small" />
              </div>
              {/* Row 2 */}
              <div className="col-span-12 md:col-span-4 md:mt-24">
                <WorkCard work={loireWorks[2]} size="small" />
              </div>
              <div className="col-span-12 md:col-span-8">
                <WorkCard work={loireWorks[3]} size="large" />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Marquee strip */}
        <Marquee
          items={[
            "Stratégie de marque",
            "Design graphique",
            "Direction artistique",
            "Identité visuelle",
            "Art original",
            "Peinture",
            "Digital",
          ]}
        />

        {/* STUDIO INTRO */}
        <section className="section-y">
          <div className="liore-container grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
            <div className="md:col-span-4">
              <p className="eyebrow">Le studio</p>
            </div>
            <ScrollReveal className="md:col-span-8">
              <h2 className="display-section mb-10">
                Un atelier qui pense<br />avant de dessiner.
              </h2>
              <p className="ui-text text-lg max-w-2xl">
                Depuis Abidjan, Gauthier Ekoue-Bla conçoit des identités, des œuvres
                et des expériences digitales pour des marques exigeantes. Une
                approche méticuleuse — chaque pixel compte — au service d'images
                qui durent.
              </p>
              <div className="mt-10">
                <Link to="/about" className="btn-ghost">Lire la suite</Link>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <hr className="hairline" />

        {/* SERVICES TEASER */}
        <section className="section-y bg-surface">
          <div className="liore-container">
            <p className="eyebrow mb-8">Services</p>
            <h2 className="display-section mb-16">Ce que je propose.</h2>
            <ScrollReveal stagger={100} className="grid grid-cols-1 md:grid-cols-2 gap-px bg-hairline">
              {[
                ["01", "Brand Strategy", "Positionnement, narratif, identité verbale et visuelle."],
                ["02", "Digital Design", "Sites, interfaces, expériences sur mesure."],
                ["03", "Art Direction", "Direction artistique éditoriale, campagnes, OOH."],
                ["04", "Original Artworks", "Œuvres originales, éditions limitées, commandes."],
              ].map(([n, t, d]) => (
                <div key={n} className="bg-background p-10 md:p-14">
                  <p className="ui-text text-xs tracking-[0.2em] text-muted-foreground mb-6">— {n}</p>
                  <h3 className="display-card mb-4">{t}</h3>
                  <p className="ui-text text-sm text-body">{d}</p>
                </div>
              ))}
            </ScrollReveal>
            <div className="mt-12">
              <Link to="/services" className="btn-ghost">Tous les services</Link>
            </div>
          </div>
        </section>

        <hr className="hairline" />

        {/* CONTACT CTA */}
        <section className="section-y">
          <div className="liore-container text-center">
            <p className="eyebrow mb-10">Travaillons ensemble</p>
            <ScrollReveal>
              <h2 className="display-hero mb-12">Une idée<br /><span className="italic">à faire exister ?</span></h2>
              <Link to="/contact" className="btn-primary">Démarrer un projet</Link>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Home;
