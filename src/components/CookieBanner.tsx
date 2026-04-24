import { useEffect, useState } from "react";

const STORAGE_KEY = "cookie-consent";

const CookieBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) setVisible(true);
  }, []);

  const setConsent = (value: "accepted" | "declined") => {
    localStorage.setItem(STORAGE_KEY, value);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Bandeau de cookies"
      className="fixed bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-[100] bg-background border border-border shadow-lg p-5 fade-in-up"
    >
      <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
        Cookies
      </p>
      <p className="text-sm leading-relaxed mb-4">
        Ce site utilise uniquement des cookies essentiels au bon fonctionnement de la
        navigation. Aucun cookie publicitaire ni outil de pistage tiers n'est déposé
        sans votre accord.
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setConsent("accepted")}
          className="text-xs px-4 py-2 bg-foreground text-background hover:opacity-80 transition-opacity"
        >
          Accepter
        </button>
        <button
          onClick={() => setConsent("declined")}
          className="text-xs px-4 py-2 border border-border hover:bg-muted transition-colors"
        >
          Refuser
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;
