import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const items = [
  { name: "Travaux", path: "/work" },
  { name: "À propos", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const { pathname } = useLocation();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<"FR" | "EN">("FR");

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      if (Math.abs(y - last) < 6) return;
      if (y > 80 && y > last) setHidden(true);
      else setHidden(false);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Close mobile menu on route change
  useEffect(() => { setOpen(false); }, [pathname]);

  const isActive = (p: string) =>
    p === "/work"
      ? pathname === "/work" || pathname.startsWith("/project") || pathname === "/collections" || pathname === "/expositions"
      : pathname === p || pathname.startsWith(p + "/");

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
        style={{
          backgroundColor: scrolled ? "rgba(245,242,238,0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid hsl(var(--hairline))" : "1px solid transparent",
          transitionProperty: "all",
        }}
      >
        <nav className="liore-container flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            to="/"
            className="font-serif text-base md:text-lg shrink-0"
            style={{ letterSpacing: "0.3em", fontWeight: 300, color: "hsl(var(--ink))" }}
          >
            G.ÉKOUÉBLA
          </Link>

          {/* Center nav (desktop) */}
          <ul className="hidden md:flex items-center gap-12 absolute left-1/2 -translate-x-1/2">
            {items.map((it) => (
              <li key={it.path}>
                <Link
                  to={it.path}
                  className="nav-link-loire"
                  data-active={isActive(it.path)}
                >
                  {it.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right cluster */}
          <div className="hidden md:flex items-center gap-6 shrink-0">
            <Link to="/work" className="loire-ghost-btn">Galerie</Link>
            <div className="flex items-center gap-1 text-[11px] font-light tracking-[0.18em]"
                 style={{ fontFamily: "Jost, sans-serif" }}>
              <button
                onClick={() => setLang("FR")}
                className="transition-opacity duration-300"
                style={{ color: lang === "FR" ? "hsl(var(--ink))" : "hsl(var(--muted-ink))" }}
                aria-pressed={lang === "FR"}
              >FR</button>
              <span style={{ color: "hsl(var(--muted-ink))" }}>/</span>
              <button
                onClick={() => setLang("EN")}
                className="transition-opacity duration-300"
                style={{ color: lang === "EN" ? "hsl(var(--ink))" : "hsl(var(--muted-ink))" }}
                aria-pressed={lang === "EN"}
              >EN</button>
            </div>
          </div>

          {/* Mobile trigger */}
          <button
            className="md:hidden p-2 -mr-2"
            onClick={() => setOpen(true)}
            aria-label="Ouvrir le menu"
          >
            <Menu size={20} />
          </button>
        </nav>
      </header>

      {/* Mobile fullscreen overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-background transition-opacity duration-500 md:hidden ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between h-20 liore-container">
          <Link to="/" onClick={() => setOpen(false)} className="font-serif text-base"
                style={{ letterSpacing: "0.3em", fontWeight: 300 }}>
            G.ÉKOUÉBLA
          </Link>
          <button onClick={() => setOpen(false)} aria-label="Fermer le menu" className="p-2 -mr-2">
            <X size={22} />
          </button>
        </div>
        <div className="h-[calc(100vh-5rem)] flex flex-col items-center justify-center gap-8 px-6">
          {items.map((it, i) => (
            <Link
              key={it.path}
              to={it.path}
              onClick={() => setOpen(false)}
              className="font-serif italic"
              style={{
                fontSize: "42px",
                fontWeight: 300,
                lineHeight: 1.1,
                color: isActive(it.path) ? "hsl(var(--gold))" : "hsl(var(--ink))",
                opacity: open ? 1 : 0,
                transform: open ? "translateY(0)" : "translateY(12px)",
                transition: `opacity 600ms ease ${80 * i}ms, transform 600ms ease ${80 * i}ms`,
              }}
            >
              {it.name}
            </Link>
          ))}
          <div className="pt-6">
            <Link
              to="/work"
              onClick={() => setOpen(false)}
              className="loire-ghost-btn"
              style={{
                opacity: open ? 1 : 0,
                transition: `opacity 600ms ease ${80 * items.length}ms`,
              }}
            >
              Galerie
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
