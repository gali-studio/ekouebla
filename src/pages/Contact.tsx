import { useEffect, useState } from "react";
import { z } from "zod";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(1, "Nom requis").max(100),
  email: z.string().trim().email("Email invalide").max(255),
  company: z.string().trim().max(120).optional(),
  type: z.string().min(1),
  message: z.string().trim().min(1, "Message requis").max(2000),
});

const inputBase: React.CSSProperties = {
  background: "transparent",
  border: 0,
  borderBottom: "1px solid hsl(var(--hairline))",
  padding: "16px 0",
  width: "100%",
  fontFamily: "Elms Sans, sans-serif",
  fontSize: 16,
  fontWeight: 300,
  color: "hsl(var(--body))",
  outline: "none",
  transition: "border-color 300ms ease",
};

const labelStyle: React.CSSProperties = {
  fontFamily: "Elms Sans, sans-serif",
  fontSize: 10,
  letterSpacing: "0.22em",
  textTransform: "uppercase",
  color: "hsl(var(--muted-ink))",
};

const Contact = () => {
  const [form, setForm] = useState({
    name: "", email: "", company: "", type: "Branding", message: "",
  });

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const onChange = (k: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm({ ...form, [k]: e.target.value });

  const onFocus = (e: React.FocusEvent<HTMLElement>) => {
    (e.currentTarget as HTMLElement).style.borderBottomColor = "hsl(var(--gold))";
  };
  const onBlur = (e: React.FocusEvent<HTMLElement>) => {
    (e.currentTarget as HTMLElement).style.borderBottomColor = "hsl(var(--hairline))";
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      toast.error(r.error.issues[0]?.message ?? "Formulaire invalide");
      return;
    }
    const subject = encodeURIComponent(`[${form.type}] Contact — ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\n—\n${form.name}${form.company ? ` · ${form.company}` : ""}\n${form.email}`
    );
    window.location.href = `mailto:gauthier@ekouebla.com?subject=${subject}&body=${body}`;
    toast.success("Merci, votre client mail s'ouvre.");
  };

  return (
    <>
      <Navbar />
      <main className="bg-background page-transition">
        <section className="pt-40 pb-24">
          <div className="liore-container grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20">
            {/* LEFT */}
            <div className="md:col-span-5">
              <p className="eyebrow mb-8">Contact</p>
              <h1
                className="font-serif italic"
                style={{
                  fontWeight: 300,
                  fontSize: "clamp(40px, 6vw, 64px)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.01em",
                }}
              >
                Travaillons<br />ensemble.
              </h1>
              <p
                className="mt-8 max-w-md"
                style={{
                  fontFamily: "Elms Sans, sans-serif", fontSize: 16, fontWeight: 300,
                  lineHeight: 1.8, color: "hsl(var(--body))",
                }}
              >
                Basé à Abidjan, disponible pour des projets en Côte d'Ivoire et à
                l'international.
              </p>

              <div className="mt-14 space-y-8">
                {[
                  ["Studio", "Gali Studio, Abidjan, Cocody"],
                  ["Email", "gauthier@ekouebla.com"],
                  ["Disponible", "Nouveaux projets acceptés"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <p style={labelStyle} className="mb-2">{k}</p>
                    <p className="font-serif" style={{ fontSize: 18, color: "hsl(var(--ink))" }}>
                      {v}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-12">
                <p style={labelStyle} className="mb-3">Réseaux</p>
                <div className="flex flex-wrap gap-6">
                  {[
                    { l: "Instagram", h: "https://instagram.com/" },
                    { l: "LinkedIn", h: "https://www.linkedin.com/in/gauthierekouebla/" },
                    { l: "Behance", h: "https://www.behance.net/" },
                  ].map((s) => (
                    <a
                      key={s.l}
                      href={s.h}
                      target="_blank"
                      rel="noreferrer"
                      className="story-link"
                      style={{
                        fontFamily: "Elms Sans, sans-serif", fontSize: 10,
                        letterSpacing: "0.22em", textTransform: "uppercase",
                        fontWeight: 300, color: "hsl(var(--ink))",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "hsl(var(--gold))")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "hsl(var(--ink))")}
                    >
                      {s.l}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT — Form */}
            <form onSubmit={onSubmit} className="md:col-span-7 space-y-2">
              <input
                placeholder="Nom complet *"
                value={form.name}
                onChange={onChange("name")}
                onFocus={onFocus}
                onBlur={onBlur}
                style={inputBase}
                maxLength={100}
                required
              />
              <input
                type="email"
                placeholder="Email *"
                value={form.email}
                onChange={onChange("email")}
                onFocus={onFocus}
                onBlur={onBlur}
                style={inputBase}
                maxLength={255}
                required
              />
              <input
                placeholder="Entreprise (optionnel)"
                value={form.company}
                onChange={onChange("company")}
                onFocus={onFocus}
                onBlur={onBlur}
                style={inputBase}
                maxLength={120}
              />
              <select
                value={form.type}
                onChange={onChange("type")}
                onFocus={onFocus}
                onBlur={onBlur}
                style={inputBase}
              >
                {["Branding", "Digital", "Art", "Conseil", "Autre"].map((o) => (
                  <option key={o} value={o}>Type de projet — {o}</option>
                ))}
              </select>
              <textarea
                rows={5}
                placeholder="Message *"
                value={form.message}
                onChange={onChange("message")}
                onFocus={onFocus}
                onBlur={onBlur}
                style={{ ...inputBase, resize: "vertical" }}
                maxLength={2000}
                required
              />
              <div className="pt-8">
                <button
                  type="submit"
                  style={{
                    background: "hsl(var(--ink))",
                    color: "#fff",
                    padding: "16px 40px",
                    fontFamily: "Elms Sans, sans-serif",
                    fontWeight: 500,
                    fontSize: 11,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    border: "1px solid hsl(var(--ink))",
                  }}
                  className="w-full md:w-auto transition-colors hover:opacity-90"
                >
                  Envoyer le message
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Contact;
