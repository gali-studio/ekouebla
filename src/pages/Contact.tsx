import Navbar from "@/components/Navbar";
import FloatingNav from "@/components/FloatingNav";
import { Mail, MapPin, Linkedin } from "lucide-react";

const Contact = () => {
  return (
    <>
      <main className="min-h-screen bg-background page-transition">
        <Navbar />

        <section className="pt-32 pb-16 px-6 md:px-10 border-b border-hairline">
          <div className="max-w-4xl mx-auto">
            <p className="eyebrow mb-4">Écrire à l'artiste</p>
            <h1 className="display-serif text-5xl md:text-7xl leading-[0.95]">
              Contact
            </h1>
            <p className="font-serif italic text-muted-foreground text-lg mt-4 max-w-2xl">
              Pour une acquisition, une commande, un prêt d'œuvre, une collaboration
              de marque ou la presse — écrivez-moi directement.
            </p>
          </div>
        </section>

        <section className="px-6 md:px-10 py-16">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <p className="eyebrow mb-3">Courriel</p>
                <a
                  href="mailto:gauthier@ekouebla.com"
                  className="flex items-center gap-3 text-lg font-serif hover:opacity-70 transition-opacity"
                >
                  <Mail size={18} />
                  gauthier@ekouebla.com
                </a>
              </div>

              <div>
                <p className="eyebrow mb-3">Atelier</p>
                <p className="flex items-center gap-3 text-lg font-serif text-muted-foreground">
                  <MapPin size={18} />
                  Abidjan, Côte d'Ivoire
                </p>
              </div>

              <div>
                <p className="eyebrow mb-3">Réseaux</p>
                <div className="flex gap-2">
                  <a
                    href="https://www.linkedin.com/in/gauthierekouebla/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 border border-hairline hover:bg-foreground hover:text-background transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={16} />
                  </a>
                </div>
              </div>
            </div>

            <div className="border-l border-hairline pl-8 space-y-6">
              <div>
                <p className="eyebrow mb-2">Acquisition</p>
                <p className="text-sm text-foreground/80 leading-relaxed">
                  Toutes les œuvres sont disponibles à la vente directe via la
                  galerie. Paiement sécurisé, certificat d'authenticité signé,
                  emballage muséal et assurance transport inclus.
                </p>
              </div>
              <div>
                <p className="eyebrow mb-2">Commande</p>
                <p className="text-sm text-foreground/80 leading-relaxed">
                  Pour une œuvre sur mesure ou une édition spéciale, écrivez-moi
                  en précisant le format souhaité, le contexte d'accrochage et le
                  délai. Je reviens vers vous sous 48 h.
                </p>
              </div>
              <div>
                <p className="eyebrow mb-2">Presse & Prêts</p>
                <p className="text-sm text-foreground/80 leading-relaxed">
                  Dossier presse, visuels haute définition et conditions de prêt
                  disponibles sur demande.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <FloatingNav />
    </>
  );
};

export default Contact;
