import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getProjectById, projects, formatEUR, formatXOF } from "@/data/projects";
import Navbar from "@/components/Navbar";
import FloatingNav from "@/components/FloatingNav";
import { PaymentTestModeBanner } from "@/components/PaymentTestModeBanner";
import { useStripeCheckout } from "@/hooks/useStripeCheckout";
import { PROJECT_PRICE_IDS } from "@/lib/stripe";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

const Project = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = getProjectById(id || "");
  const { openCheckout, closeCheckout, isOpen, checkoutElement } = useStripeCheckout();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <>
        <main className="min-h-screen bg-background">
          <Navbar />
          <div className="pt-40 pb-24 px-6 text-center">
            <h1 className="display-serif text-5xl mb-4">Œuvre introuvable</h1>
            <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Retour à la galerie
            </Link>
          </div>
        </main>
        <FloatingNav />
      </>
    );
  }

  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  const priceId = PROJECT_PRICE_IDS[project.id];

  const handleAcquire = () => {
    if (!priceId || project.status === "sold") return;
    openCheckout({
      priceId,
      quantity: 1,
      returnUrl: `${window.location.origin}/checkout/return?session_id={CHECKOUT_SESSION_ID}`,
    });
  };

  return (
    <>
      <PaymentTestModeBanner />
      <main className="min-h-screen bg-background page-transition">
        <Navbar />

        {/* HEADER - Cartel d'œuvre */}
        <section className="pt-24 px-6 md:px-10 border-b border-hairline">
          <div className="max-w-6xl mx-auto py-10">
            <p className="eyebrow mb-4">Série — {project.series}</p>
            <h1 className="display-serif text-5xl md:text-7xl lg:text-8xl leading-[0.95] mb-3">
              {project.title}
            </h1>
            <p className="font-serif italic text-muted-foreground text-lg">
              Gauthier Ekoue-Bla — {project.year}
            </p>
          </div>
        </section>

        {/* LAYOUT — œuvre + cartel à droite */}
        <section className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr]">
          {/* Image plein cadre */}
          <div className="hall-frame relative min-h-[60vh] lg:min-h-[calc(100vh-1px)] flex items-center justify-center overflow-hidden p-8 lg:p-16">
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 30%, hsl(var(--hall-foreground) / 0.08) 0%, transparent 60%)",
              }}
            />
            {project.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${project.title} - ${index + 1}`}
                className="relative z-10 max-w-full max-h-[80vh] w-auto h-auto object-contain shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
                loading="lazy"
              />
            ))}
          </div>

          {/* Cartel détaillé */}
          <aside className="bg-background border-l border-hairline">
            <div className="px-8 lg:px-12 py-10 border-b border-hairline">
              <p className="eyebrow mb-3">Note de l'artiste</p>
              <p className="font-serif italic text-base leading-relaxed text-foreground/85">
                « {project.description} »
              </p>
            </div>

            <div className="grid grid-cols-2 px-8 lg:px-12 py-8 gap-y-6 border-b border-hairline">
              <div>
                <p className="eyebrow mb-1.5">Médium</p>
                <p className="text-sm">{project.medium}</p>
              </div>
              <div>
                <p className="eyebrow mb-1.5">Format</p>
                <p className="text-sm">{project.dimensions}</p>
              </div>
              <div>
                <p className="eyebrow mb-1.5">Édition</p>
                <p className="text-sm">{project.edition}</p>
              </div>
              <div>
                <p className="eyebrow mb-1.5">Année</p>
                <p className="text-sm">{project.year}</p>
              </div>
              <div className="col-span-2">
                <p className="eyebrow mb-1.5">Catégorie</p>
                <p className="text-sm">
                  {project.tags.map((t) => `#${t}`).join(" ")}
                </p>
              </div>
            </div>

            <div className="px-8 lg:px-12 py-8 border-b border-hairline">
              <p className="eyebrow mb-3">Prix de vente</p>
              <p className="display-serif text-4xl">{formatEUR(project.priceEUR)}</p>
              <p className="text-sm text-muted-foreground mt-1">
                ≈ {formatXOF(project.priceXOF)}
              </p>
              <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
                Livraison sécurisée · Certificat d'authenticité inclus
              </p>
            </div>

            <div className="px-8 lg:px-12 py-8 space-y-3">
              <button
                onClick={handleAcquire}
                disabled={project.status === "sold" || !priceId}
                className="museum-btn w-full"
              >
                {project.status === "sold" ? "— Œuvre vendue —" : "Acquérir cette œuvre"}
              </button>
              <a
                href="mailto:gauthier@ekouebla.com?subject=Demande d'informations"
                className="museum-btn-ghost w-full"
              >
                Demander des informations
              </a>
            </div>

            <div className="px-8 lg:px-12 py-6 border-t border-hairline space-y-2 text-xs text-muted-foreground">
              <p>🔒 Paiement sécurisé · Stripe</p>
              <p>📦 Emballage muséal · Assurance transport</p>
              <p>📜 Certificat d'authenticité signé & numéroté</p>
              <p>↩ Retour sous 14 jours</p>
            </div>
          </aside>
        </section>

        {/* Navigation entre œuvres */}
        <section className="py-12 px-6 md:px-10 border-t border-hairline">
          <div className="flex items-center justify-between max-w-6xl mx-auto">
            {prevProject ? (
              <button
                onClick={() => navigate(`/project/${prevProject.id}`)}
                className="group flex items-center gap-3 text-left hover:opacity-70 transition-opacity duration-300"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-2 transition-transform duration-300" />
                <div>
                  <p className="eyebrow">Précédent</p>
                  <p className="font-serif text-base mt-0.5">{prevProject.title}</p>
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextProject ? (
              <button
                onClick={() => navigate(`/project/${nextProject.id}`)}
                className="group flex items-center gap-3 text-right hover:opacity-70 transition-opacity duration-300"
              >
                <div>
                  <p className="eyebrow">Suivant</p>
                  <p className="font-serif text-base mt-0.5">{nextProject.title}</p>
                </div>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
              </button>
            ) : (
              <div />
            )}
          </div>
        </section>
      </main>

      {/* Modale checkout */}
      {isOpen && (
        <div className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 overflow-y-auto">
          <div className="relative bg-background w-full max-w-2xl my-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b border-hairline">
              <p className="eyebrow">Paiement sécurisé · {project.title}</p>
              <button
                onClick={closeCheckout}
                aria-label="Fermer le paiement"
                className="p-2 hover:opacity-70 transition-opacity"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-2 md:p-4">{checkoutElement}</div>
          </div>
        </div>
      )}

      <FloatingNav />
    </>
  );
};

export default Project;
