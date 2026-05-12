import { Link } from "react-router-dom";

const eyebrowDark: React.CSSProperties = {
  fontFamily: "Elms Sans, sans-serif",
  fontSize: 10,
  fontWeight: 400,
  letterSpacing: "0.22em",
  textTransform: "uppercase",
  color: "rgba(245,242,238,0.45)",
  borderLeft: "2px solid hsl(var(--gold))",
  paddingLeft: 12,
  display: "inline-block",
  marginBottom: 18,
};

const linkStyle: React.CSSProperties = {
  fontFamily: "Elms Sans, sans-serif",
  fontSize: 12,
  fontWeight: 300,
  color: "rgba(245,242,238,0.5)",
  transition: "color 250ms ease",
};

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer
      style={{
        background: "hsl(var(--ink))",
        color: "rgba(245,242,238,0.6)",
        borderTop: "1px solid rgba(245,242,238,0.08)",
      }}
    >
      <div className="liore-container py-20 md:py-28">
        <div className="grid grid-cols-12 gap-10">
          {/* Brand */}
          <div className="col-span-12 md:col-span-4">
            <p
              className="font-serif"
              style={{
                color: "#fff",
                fontSize: 24,
                fontWeight: 300,
                letterSpacing: "0.3em",
                lineHeight: 1.1,
              }}
            >
              GAUTHIER EKOUE-BLA
            </p>
            <p
              className="font-serif italic mt-5"
              style={{ fontSize: 16, color: "rgba(245,242,238,0.5)" }}
            >
              Créer du sens. Marquer les esprits.
            </p>
            <div className="mt-8">
              <span
                className="inline-block"
                style={{
                  fontFamily: "Elms Sans, sans-serif",
                  fontSize: 9,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  padding: "6px 12px",
                  background: "rgba(184,147,90,0.15)",
                  border: "1px solid hsl(var(--gold))",
                  color: "hsl(var(--gold))",
                }}
              >
                ● Disponible pour projets
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="col-span-6 md:col-span-3">
            <p style={eyebrowDark}>Navigation</p>
            <ul className="space-y-2">
              {[
                { name: "Travaux", to: "/work" },
                { name: "À propos", to: "/about" },
                { name: "Services", to: "/services" },
                { name: "Contact", to: "/contact" },
                { name: "Galerie", to: "/gallery" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    style={linkStyle}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,242,238,0.5)")}
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="col-span-6 md:col-span-3">
            <p style={eyebrowDark}>Services</p>
            <ul className="space-y-2">
              {["Branding", "Digital", "Art", "Conseil"].map((s) => (
                <li key={s}>
                  <Link
                    to="/services"
                    style={linkStyle}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,242,238,0.5)")}
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Suivre */}
          <div className="col-span-12 md:col-span-2">
            <p style={eyebrowDark}>Suivre</p>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://www.linkedin.com/in/gauthierekouebla/"
                  target="_blank"
                  rel="noreferrer"
                  style={linkStyle}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,242,238,0.5)")}
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div style={{ borderTop: "1px solid rgba(245,242,238,0.08)" }}>
        <div
          className="liore-container py-6 flex flex-col md:flex-row items-center justify-between gap-3"
          style={{
            fontFamily: "Elms Sans, sans-serif",
            fontSize: 11,
            fontWeight: 300,
            color: "rgba(245,242,238,0.35)",
          }}
        >
          <p>© {year} Gauthier Ekoue-Bla. Tous droits réservés.</p>
          <p>Abidjan · Côte d'Ivoire</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
