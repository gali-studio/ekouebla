import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { projects, formatEUR } from "@/data/projects";

const Home = () => {
  const featured = projects.slice(0, 3);

  return (
    <>
      <Navbar />
      <main className="bg-background page-transition">
        {/* HERO */}
        <section className="min-h-screen flex flex-col justify-end pb-24 pt-40">
          <div className="liore-container">
            <ScrollReveal stagger={120}>
              <div>
                <p className="eyebrow mb-10">Designer & Artist — Abidjan, Côte d'Ivoire</p>
              </div>
              <div>
                <h1 className="display-hero">
                  Créer du sens.<br />
                  <span className="italic" style={{ color: "hsl(var(--gold))" }}>Marquer</span> les esprits.
                </h1>
              </div>
              <div>
                <div className="mt-12 max-w-xl">
                  <p className="ui-text text-base">
                    Studio créatif au croisement de l'art, de la stratégie de marque
                    et du design digital. Avec startups, marques lifestyle et
                    entreprises B2B — en Afrique et à l'international.
                  </p>
                </div>
              </div>
              <div>
                <div className="mt-12 flex flex-wrap items-center gap-4">
                  <Link to="/work" className="btn-primary">Voir le travail</Link>
                  <Link to="/contact" className="btn-ghost">Travailler ensemble</Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <hr className="hairline" />

        {/* SELECTED WORKS */}
        <section className="section-y bg-surface">
          <div className="liore-container">
            <div className="flex items-end justify-between mb-16 gap-8">
              <div>
                <p className="eyebrow mb-6">Œuvres sélectionnées</p>
                <h2 className="display-section">Quelques pièces<br />récentes.</h2>
              </div>
              <Link to="/work" className="nav-link hidden md:inline">→ Toute la galerie</Link>
            </div>
            <ScrollReveal stagger={140} className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12">
              {featured.map((p) => (
                <Link key={p.id} to={`/project/${p.id}`} className="project-card group">
                  <div className="aspect-[4/5] overflow-hidden bg-muted">
                    <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="pt-5">
                    <p className="eyebrow mb-2">{p.series} · {p.year}</p>
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="display-card">{p.title}</p>
                      <p className="ui-text text-sm text-muted-foreground">{formatEUR(p.priceEUR)}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </ScrollReveal>
          </div>
        </section>

        <hr className="hairline" />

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
                Depuis Abidjan, Gauthier Ékouébla conçoit des identités, des œuvres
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
