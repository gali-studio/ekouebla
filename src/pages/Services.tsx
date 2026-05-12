import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

const services = [
  {
    n: "01",
    title: "Brand Strategy",
    body:
      "Positionnement, plateforme de marque, narratif, naming, identité verbale et visuelle. Pour startups, marques lifestyle et entreprises B2B.",
    deliverables: ["Audit & positionnement", "Plateforme de marque", "Naming & verbal", "Identité visuelle"],
  },
  {
    n: "02",
    title: "Digital Design",
    body:
      "Conception de sites, interfaces et produits digitaux sur mesure — design system, prototypage, livraison aux équipes techniques.",
    deliverables: ["UX/UI", "Design system", "Site editorial", "Landing produit"],
  },
  {
    n: "03",
    title: "Art Direction",
    body:
      "Direction artistique pour campagnes, éditions, affichage OOH/DOOH, photographie et collaborations éditoriales.",
    deliverables: ["Campagnes", "Éditions print", "OOH / DOOH", "Direction photo"],
  },
  {
    n: "04",
    title: "Original Artworks",
    body:
      "Œuvres originales en édition limitée, commandes pour collectionneurs, espaces privés ou institutions.",
    deliverables: ["Édition limitée", "Commande sur mesure", "Certificat d'authenticité", "Livraison muséale"],
  },
];

const Services = () => {
  return (
    <>
      <Navbar />
      <main className="bg-background page-transition">
        <section className="pt-40 pb-16">
          <div className="liore-container">
            <p className="eyebrow mb-8">Services</p>
            <h1 className="display-hero max-w-4xl">
              Stratégie, design,<br /><span className="italic">direction artistique.</span>
            </h1>
            <p className="ui-text text-lg max-w-2xl mt-12">
              Quatre disciplines, une même exigence : créer des marques et des
              œuvres qui ont du sens — et qui marquent.
            </p>
          </div>
        </section>

        <hr className="hairline" />

        <section>
          {services.map((s, i) => (
            <ScrollReveal key={s.n}>
              <article className={`section-y ${i % 2 === 1 ? "bg-surface" : ""} border-b border-hairline`}>
                <div className="liore-container grid grid-cols-1 md:grid-cols-12 gap-10">
                  <div className="md:col-span-3">
                    <p className="ui-text text-xs tracking-[0.22em] text-muted-foreground">— {s.n}</p>
                    <p className="eyebrow mt-4">Service</p>
                  </div>
                  <div className="md:col-span-6">
                    <h2 className="display-section mb-6">{s.title}</h2>
                    <p className="ui-text text-base text-body max-w-xl">{s.body}</p>
                  </div>
                  <div className="md:col-span-3">
                    <p className="eyebrow mb-4">Livrables</p>
                    <ul className="space-y-2">
                      {s.deliverables.map((d) => (
                        <li key={d} className="ui-text text-sm border-b border-hairline pb-2">{d}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </section>

        <section className="section-y">
          <div className="liore-container text-center">
            <h2 className="display-section mb-10">Un projet en tête ?</h2>
            <Link to="/contact" className="btn-primary">Écrire à l'atelier</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Services;
