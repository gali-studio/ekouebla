import Navbar from "@/components/Navbar";
import FloatingNav from "@/components/FloatingNav";

interface Show {
  title: string;
  venue: string;
  city: string;
  year: string;
  status: "à venir" | "passée" | "en cours";
  note?: string;
}

const shows: Show[] = [
  {
    title: "Cycles & Cosmogonies",
    venue: "Solo show — Galerie en préparation",
    city: "Abidjan",
    year: "2026",
    status: "à venir",
    note: "Présentation des séries Cycles et Cosmogonies — œuvres récentes.",
  },
  {
    title: "Manifestes Typographiques",
    venue: "Exposition collective",
    city: "Lomé",
    year: "2024",
    status: "passée",
    note: "Présentation de Tar dans une sélection de pièces typographiques contemporaines.",
  },
  {
    title: "Champs Chromatiques",
    venue: "Studio Open Doors",
    city: "Abidjan",
    year: "2023",
    status: "passée",
    note: "Première présentation publique de Medi.",
  },
];

const Expositions = () => {
  return (
    <>
      <main className="min-h-screen bg-background page-transition">
        <Navbar />

        <section className="pt-32 pb-12 px-6 md:px-10 border-b border-hairline">
          <div className="max-w-5xl mx-auto">
            <p className="eyebrow mb-4">Programme</p>
            <h1 className="display-serif text-5xl md:text-7xl leading-[0.95]">
              Expositions
            </h1>
            <p className="font-serif italic text-muted-foreground text-lg mt-4 max-w-2xl">
              Présentations passées et à venir. Pour toute demande de prêt, presse
              ou commissariat, écrivez-moi directement.
            </p>
          </div>
        </section>

        <section className="px-6 md:px-10 py-16">
          <div className="max-w-5xl mx-auto divide-y divide-hairline">
            {shows.map((s, i) => (
              <article
                key={i}
                className="grid grid-cols-12 gap-4 py-8 hover:bg-muted/40 transition-colors px-2 -mx-2"
              >
                <div className="col-span-2">
                  <p className="display-serif text-3xl">{s.year}</p>
                  <p className="eyebrow mt-1">{s.status}</p>
                </div>
                <div className="col-span-10">
                  <h2 className="font-serif text-2xl mb-1">{s.title}</h2>
                  <p className="text-sm text-foreground/80">{s.venue}</p>
                  <p className="text-sm text-muted-foreground">{s.city}</p>
                  {s.note && (
                    <p className="text-sm text-muted-foreground mt-3 max-w-xl leading-relaxed font-serif italic">
                      {s.note}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <FloatingNav />
    </>
  );
};

export default Expositions;
