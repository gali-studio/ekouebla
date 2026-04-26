import { useSearchParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import FloatingNav from "@/components/FloatingNav";
import { PaymentTestModeBanner } from "@/components/PaymentTestModeBanner";

export default function CheckoutReturn() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");

  return (
    <>
      <PaymentTestModeBanner />
      <main className="min-h-screen bg-background page-transition">
        <Navbar />
        <section className="pt-40 pb-32 px-6 text-center max-w-xl mx-auto">
          {sessionId ? (
            <>
              <p className="eyebrow mb-6">Confirmation</p>
              <h1 className="display-serif text-5xl mb-6">Merci.</h1>
              <p className="text-base text-muted-foreground leading-relaxed mb-2">
                Votre acquisition est enregistrée. Un courriel de confirmation vous
                parviendra dans les prochaines minutes, accompagné du certificat
                d'authenticité signé et numéroté.
              </p>
              <p className="text-xs text-muted-foreground mt-8 font-mono break-all">
                Réf. {sessionId}
              </p>
              <div className="mt-12 flex gap-3 justify-center">
                <Link to="/" className="museum-btn-ghost">Retour à la galerie</Link>
              </div>
            </>
          ) : (
            <>
              <h1 className="display-serif text-4xl mb-4">Aucune session trouvée</h1>
              <Link to="/" className="museum-btn-ghost mt-6 inline-flex">Retour à la galerie</Link>
            </>
          )}
        </section>
      </main>
      <FloatingNav />
    </>
  );
}
