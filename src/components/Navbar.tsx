import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const items = [
  { name: "Work", path: "/work" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const { pathname } = useLocation();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) < 6) return;
      if (y > 80 && y > last) setHidden(true);
      else setHidden(false);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (p: string) =>
    p === "/work" ? pathname === "/work" || pathname.startsWith("/project") || pathname === "/collections" || pathname === "/expositions"
                  : pathname === p || pathname.startsWith(p + "/");

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-transform duration-500 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${scrolled ? "bg-background/85 backdrop-blur-md border-b border-hairline" : "bg-transparent"}`}
    >
      <nav className="liore-container flex items-center justify-between h-20">
        <Link
          to="/"
          className="font-serif text-base md:text-lg"
          style={{ letterSpacing: "0.3em", fontWeight: 300 }}
        >
          G.ÉKOUÉBLA
        </Link>
        <ul className="hidden md:flex items-center gap-10">
          {items.map((it) => (
            <li key={it.path}>
              <Link to={it.path} className={`nav-link ${isActive(it.path) ? "active" : ""}`}>
                {it.name}
              </Link>
            </li>
          ))}
        </ul>
        <div className="md:hidden">
          <Link to="/contact" className="nav-link">Contact</Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
