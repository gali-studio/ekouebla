import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Eye, Share2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CanvasArtwork from "@/components/CanvasArtwork";
import ViewInRoomModal from "@/components/ViewInRoomModal";
import ShareModal from "@/components/ShareModal";
import { getLoireWork, loireWorks, type LoirePalette } from "@/data/loireWorks";

const PALETTES: Record<LoirePalette, [string, string, string]> = {
  warm: ["#1a0f07", "#c48050", "#f5edd8"],
  blue: ["#060c1a", "#2d6ccc", "#a8d0f8"],
  gold: ["#0d0a04", "#c9a020", "#f8f0c0"],
};

const WorkProduct = () => {
  const { slug } = useParams<{ slug: string }>();
  const work = getLoireWork(slug || "");
  const [roomOpen, setRoomOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!work) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-background pt-40 pb-24 text-center px-6">
          <h1 className="font-serif text-5xl mb-6" style={{ fontWeight: 300 }}>
            Œuvre introuvable
          </h1>
          <Link to="/work" className="btn-ghost">← Retour à la galerie</Link>
        </main>
        <Footer />
      </>
    );
  }

  const idx = loireWorks.findIndex((w) => w.slug === work.slug);
  const next = loireWorks[(idx + 1) % loireWorks.length];
  const prev = loireWorks[(idx - 1 + loireWorks.length) % loireWorks.length];
  const url = typeof window !== "undefined" ? `${window.location.origin}/work/${work.slug}` : `/work/${work.slug}`;

  return (
    <>
      <Navbar />
      <main className="min-h-screen page-transition" style={{ background: "hsl(var(--background))" }}>
        {/* Hall + Cartel */}
        <section className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] min-h-screen pt-20">
          {/* LEFT — wall */}
          <div
            className="relative flex items-center justify-center overflow-hidden p-8 md:p-16 lg:p-24"
            style={{ background: "hsl(var(--background))" }}
          >
            {/* warm museum light */}
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 25%, rgba(184,147,90,0.10) 0%, transparent 65%)",
              }}
            />
            {/* Floor line */}
            <div
              aria-hidden
              className="absolute left-0 right-0"
              style={{
                bottom: "12%",
                height: "1px",
                background: "hsl(var(--hairline))",
              }}
            />
            {/* Artwork frame */}
            <div
              className="relative z-10"
              style={{
                width: "min(72%, 540px)",
                aspectRatio: "3 / 4",
                background: "#fff",
                padding: "12px",
                boxShadow:
                  "0 50px 90px -30px rgba(15,14,12,0.35), 0 0 0 1px hsl(var(--hairline))",
              }}
            >
              <CanvasArtwork palette={PALETTES[work.palette]} seed={work.seed} alt={work.title} />
            </div>

            {/* Plate caption under artwork */}
            <div
              className="absolute left-1/2 -translate-x-1/2 text-center"
              style={{ bottom: "5%" }}
            >
              <p
                className="ui-text uppercase"
                style={{ fontSize: 9, letterSpacing: "0.3em", color: "hsl(var(--muted-ink))" }}
              >
                Gauthier Ekoue-Bla — {work.year}
              </p>
              <p className="font-serif italic mt-1" style={{ fontSize: 18, fontWeight: 300, color: "hsl(var(--ink))" }}>
                {work.title}
              </p>
            </div>
          </div>

          {/* RIGHT — cartel (dark ink, gold accent) */}
          <aside className="loire-info-panel pl-[18px] pr-8 lg:pr-12 py-10 lg:py-14">
            {/* Breadcrumb */}
            <Link
              to="/work"
              className="ui-text inline-flex items-center gap-2"
              style={{ fontSize: 11, fontWeight: 300, color: "rgba(255,255,255,0.55)" }}
            >
              <ArrowLeft size={12} /> Galerie
            </Link>

            {/* Series / Title / Year */}
            <div className="mt-10">
              <p className="eyebrow" style={{ color: "hsl(var(--gold))", borderLeftColor: "hsl(var(--gold))" }}>
                Série — {work.series}
              </p>
              <h1
                className="font-serif mt-5"
                style={{
                  fontSize: "clamp(36px, 5vw, 48px)",
                  fontWeight: 300,
                  lineHeight: 1.05,
                  letterSpacing: "-0.01em",
                  color: "hsl(36 22% 95%)",
                }}
              >
                {work.title}
              </h1>
              <p
                className="font-serif italic mt-3"
                style={{ fontSize: 18, fontWeight: 300, color: "rgba(255,255,255,0.55)" }}
              >
                Gauthier Ekoue-Bla — {work.year}
              </p>
            </div>

            <div className="hairline-dark my-10" />

            {/* Spec grid */}
            <div className="grid grid-cols-2 gap-y-7 gap-x-6">
              {[
                ["Médium", work.medium],
                ["Format", work.dimensions],
                ["Édition", work.edition],
                ["Catégorie", work.category],
              ].map(([k, v]) => (
                <div key={k}>
                  <p
                    className="ui-text uppercase mb-2"
                    style={{ fontSize: 9, letterSpacing: "0.24em", color: "rgba(255,255,255,0.5)" }}
                  >
                    {k}
                  </p>
                  <p className="ui-text" style={{ fontSize: 13, color: "hsl(36 22% 95%)" }}>
                    {v}
                  </p>
                </div>
              ))}
            </div>

            <div className="hairline-dark my-10" />

            {/* Note */}
            <div>
              <p
                className="ui-text uppercase mb-4"
                style={{ fontSize: 9, letterSpacing: "0.24em", color: "rgba(255,255,255,0.5)" }}
              >
                Note de l'artiste
              </p>
              <p
                className="font-serif italic"
                style={{
                  fontSize: 17,
                  lineHeight: 1.8,
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.85)",
                }}
              >
                « {work.description} »
              </p>
            </div>

            <div className="hairline-dark my-10" />

            {/* Price */}
            <div>
              <p
                className="ui-text uppercase mb-3"
                style={{ fontSize: 9, letterSpacing: "0.24em", color: "rgba(255,255,255,0.5)" }}
              >
                Prix
              </p>
              <p
                className="font-serif"
                style={{ fontSize: 48, fontWeight: 300, lineHeight: 1, color: "hsl(36 22% 95%)" }}
              >
                <span style={{ color: "hsl(var(--gold))" }}>€</span>
                {work.priceLabel.replace(/€\s?/, "")}
              </p>
              <p className="ui-text mt-3" style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>
                Livraison sécurisée · Certificat d'authenticité signé & numéroté
              </p>
            </div>

            {/* CTAs */}
            <div className="mt-8 grid grid-cols-1 gap-3">
              <button
                disabled={work.status === "sold"}
                onClick={() => (window.location.href = `mailto:gauthier@ekouebla.com?subject=Acquisition — ${work.title}`)}
                className="btn-gold w-full"
              >
                {work.status === "sold" ? "— Œuvre vendue —" : "Acquérir"}
              </button>
              <a
                href={`mailto:gauthier@ekouebla.com?subject=Demande d'informations — ${work.title}`}
                className="btn-ghost-dark w-full"
              >
                Demander
              </a>
            </div>

            {/* Icon row */}
            <div className="mt-8 flex flex-wrap items-center gap-8">
              <button onClick={() => setRoomOpen(true)} className="loire-icon-link">
                <Eye size={12} /> Voir dans une pièce
              </button>
              <button onClick={() => setShareOpen(true)} className="loire-icon-link">
                <Share2 size={12} /> Partager
              </button>
            </div>

            <div className="hairline-dark my-10" />

            <ul className="space-y-2 ui-text" style={{ fontSize: 11, color: "rgba(255,255,255,0.55)" }}>
              <li>Paiement sécurisé · Stripe</li>
              <li>Emballage muséal · Assurance transport</li>
              <li>Certificat d'authenticité signé & numéroté</li>
              <li>Retour sous 14 jours</li>
            </ul>
          </aside>
        </section>

        {/* Prev / Next */}
        <section className="border-t border-hairline">
          <div className="liore-container py-12 flex items-center justify-between gap-6">
            <Link to={`/work/${prev.slug}`} className="group flex items-center gap-3">
              <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
              <div>
                <p className="eyebrow">Précédent</p>
                <p className="font-serif text-lg mt-1" style={{ fontWeight: 300 }}>{prev.title}</p>
              </div>
            </Link>
            <Link to={`/work/${next.slug}`} className="group flex items-center gap-3 text-right">
              <div>
                <p className="eyebrow">Suivant</p>
                <p className="font-serif text-lg mt-1" style={{ fontWeight: 300 }}>{next.title}</p>
              </div>
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />

      <ViewInRoomModal open={roomOpen} onClose={() => setRoomOpen(false)} work={work} />
      <ShareModal open={shareOpen} onOpenChange={setShareOpen} title={work.title} url={url} />
    </>
  );
};

export default WorkProduct;
