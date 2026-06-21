import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Marquee from "@/components/Marquee";
import ScrollReveal from "@/components/ScrollReveal";
import portraitAsset from "@/assets/gauthier-portrait.png.asset.json";


const stats = [
  { n: "10+ ans", l: "d'expérience" },
  { n: "80+", l: "projets livrés" },
  { n: "30+", l: "clients actifs" },
  { n: "3", l: "continents" },
];

const milestones = [
  { y: "2011", t: "Baccalauréat Philosophie & Lettres" },
  { y: "2013", t: "Diplôme de Technicien en Communication des Entreprises" },
  { y: "2014", t: "Licence Management International" },
  { y: "2023", t: "Fondation de Gali Studio" },
  { y: "2026", t: "Fondation de CloutDealer" },
];

const clients = [
  "Gali Studio", "JCDecaux", "Jumia Group", "Présidence du Togo",
  "Panoramique Créative", "WebAlliance", "Point'Com", "Togo Telecom",
  "Radio KNTB", "TV RTDS",
];

const About = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <Navbar />
      <main className="bg-background page-transition">
        {/* HERO */}
        <section className="pt-40 pb-24">
          <div className="liore-container grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
            <div className="md:col-span-5">
              <div className="relative md:-mt-4 md:-ml-6">
                <div style={{ width: "100%", maxWidth: 500, aspectRatio: "1 / 1" }}>
                  <img
                    src={portraitAsset.url}
                    alt="Gauthier Ekoue-Bla portrait"
                    width={500}
                    height={500}
                    loading="eager"
                    decoding="async"
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>

                <p
                  className="mt-3"
                  style={{
                    fontFamily: "Poppins, sans-serif", fontSize: 10,
                    color: "hsl(var(--muted-ink))", letterSpacing: "0.18em",
                    textTransform: "uppercase",
                  }}
                >
                  Gauthier Ekoue-Bla, 2024
                </p>
              </div>
            </div>

            <div className="md:col-span-7">
              <p className="eyebrow mb-8">À propos</p>
              <h1
                className="font-serif"
                style={{
                  fontWeight: 300,
                  fontSize: "clamp(40px, 6vw, 64px)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.01em",
                }}
              >
                L'art comme stratégie.
              </h1>

              <div className="mt-10 space-y-6 max-w-xl">
                <p style={{ fontSize: 16, fontWeight: 300, lineHeight: 1.8, color: "hsl(var(--body))" }}>
                  Gauthier Ekoue-Bla est designer, artiste et directeur créatif basé
                  à Abidjan, Cocody. Il opère à l'intersection de la création
                  artistique et de la stratégie de marque.
                </p>
                <p style={{ fontSize: 16, fontWeight: 300, lineHeight: 1.8, color: "hsl(var(--body))" }}>
                  Son travail interroge les identités africaines contemporaines à
                  travers la peinture, le design graphique et la communication
                  visuelle. Chaque projet est conçu pour créer du sens et marquer
                  les esprits.
                </p>
              </div>

              <p
                className="font-serif mt-10"
                style={{ fontSize: 28, color: "hsl(var(--gold))", fontWeight: 300 }}
              >
                Gauthier Ekoue-Bla
              </p>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section style={{ background: "hsl(var(--surface))" }} className="border-y border-hairline">
          <div className="liore-container">
            <div className="grid grid-cols-2 md:grid-cols-4">
              {stats.map((s, i) => (
                <div
                  key={s.l}
                  className="py-12 md:py-16 text-center"
                  style={{
                    borderRight:
                      i < stats.length - 1 ? "1px solid hsl(var(--hairline))" : "none",
                  }}
                >
                  <p
                    className="font-serif"
                    style={{
                      fontWeight: 300,
                      fontSize: "clamp(48px, 6vw, 72px)",
                      color: "hsl(var(--ink))",
                      lineHeight: 1,
                    }}
                  >
                    {s.n}
                  </p>
                  <p
                    className="mt-3"
                    style={{
                      fontFamily: "Poppins, sans-serif", fontSize: 11, fontWeight: 300,
                      letterSpacing: "0.18em", textTransform: "uppercase",
                      color: "hsl(var(--muted-ink))",
                    }}
                  >
                    {s.l}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PHILOSOPHY */}
        <section className="section-y">
          <div className="liore-container grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-2">
              <p className="eyebrow">Philosophie</p>
            </div>
            <ScrollReveal className="md:col-span-8">
              <blockquote
                className="font-serif text-center"
                style={{
                  fontWeight: 300,
                  fontSize: "clamp(32px, 4vw, 52px)",
                  lineHeight: 1.2,
                  color: "hsl(var(--ink))",
                }}
              >
                Créer c'est choisir.<br />
                Chaque trait, chaque couleur,<br />
                chaque mot porte une intention.
              </blockquote>
            </ScrollReveal>
            <div className="md:col-span-2 flex md:justify-end items-end">
              <p className="font-serif" style={{ fontSize: 14, color: "hsl(var(--muted-ink))" }}>
                — Gauthier Ekoue-Bla
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="liore-container mt-24">
            <div className="relative">
              <div
                aria-hidden
                className="hidden md:block absolute left-0 right-0 top-6"
                style={{ height: 1, background: "hsl(var(--hairline))" }}
              />
              <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
                {milestones.map((m) => (
                  <div key={m.y} className="relative">
                    <div
                      aria-hidden
                      className="hidden md:block absolute -top-[2px] left-0"
                      style={{ width: 5, height: 5, background: "hsl(var(--gold))" }}
                    />
                    <p
                      className="font-serif"
                      style={{ fontSize: 28, fontWeight: 300, color: "hsl(var(--ink))", marginTop: 24 }}
                    >
                      {m.y}
                    </p>
                    <p
                      className="mt-2"
                      style={{
                        fontFamily: "Poppins, sans-serif", fontSize: 12, fontWeight: 300,
                        color: "hsl(var(--body))", lineHeight: 1.6,
                      }}
                    >
                      {m.t}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CLIENTS MARQUEE */}
        <Marquee items={clients} />
      </main>
      <Footer />
    </>
  );
};

export default About;
