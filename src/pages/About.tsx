import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import FloatingNav from "@/components/FloatingNav";
import ScrollRevealText from "@/components/ScrollRevealText";
import { Mail, MapPin, Linkedin } from "lucide-react";

const About = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#contact") {
      const element = document.getElementById("contact");
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const clients: { name: string; location: string; year: string; url?: string }[] = [
    { name: "Gali Studio", location: "Côte d'Ivoire", year: "2022", url: "https://galistudioci.com/" },
    { name: "JCDecaux", location: "Afrique de l'Ouest & Centrale", year: "2019", url: "https://www.jcdecauxafrica.com/" },
    { name: "Jumia Group", location: "Afrique de l'Ouest", year: "2018", url: "https://group.jumia.com/" },
    { name: "Présidence de la République du Togo", location: "", year: "2017", url: "https://presidence.gouv.tg/" },
    { name: "Agence Panoramique Créative", location: "Togo", year: "2016", url: "https://web.facebook.com/PanoramiqueCrea" },
    { name: "Agence WebAlliance", location: "Togo", year: "2015" },
    { name: "Agence Point'Com", location: "Bénin", year: "2015", url: "https://web.facebook.com/AgencePointCom229" },
    { name: "Radio KNTB", location: "Togo", year: "2014" },
    { name: "TV RTDS", location: "Togo", year: "2014" },
    { name: "Togo Telecom", location: "Togo", year: "2013", url: "https://yas.tg/" },
  ];

  const services = [
    "Direction Artistique",
    "Gestion de projet",
    "Stratégie de marque",
    "Design Graphique & Édition",
    "Publicité & OOH/DOOH",
    "Design UX/UI",
    "Design d'impression",
    "Photographie",
  ];

  const recognition = [
    { award: "Association Acteurs Du Numérique", year: "2017" },
    { award: "BlogCamp228", year: "2015" },
  ];

  return (
    <>
      <main className="min-h-screen bg-background page-transition">
        <Navbar />
        
        {/* Hero Bio Section */}
        <section className="min-h-[60vh] max-h-[70vh] flex flex-col justify-center px-6 pt-24 pb-8">
          <div className="max-w-[95%]">
            <p className="eyebrow mb-6">À propos · Persona</p>
            <ScrollRevealText 
              text="Créatif & Stratège de marque basé à Abidjan."
              className="display-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.05]"
            />
          </div>
        </section>

        {/* Bottom Info Section */}
        <section className="px-6 pb-32" id="contact">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 fade-in-up">
            {/* Experience */}
            <div>
              <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-4 border-b border-border pb-2">
                Expérience
              </h3>
              <ul className="space-y-1">
                {clients.map((client) => (
                  <li key={client.name + client.year} className="text-sm flex justify-between gap-4">
                    <span>
                      {client.url ? (
                        <a
                          href={client.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold hover:opacity-70 transition-opacity"
                        >
                          {client.name}
                        </a>
                      ) : (
                        <span className="font-bold">{client.name}</span>
                      )}
                      {client.location && (
                        <span className="text-muted-foreground"> ({client.location})</span>
                      )}
                    </span>
                    <span className="text-muted-foreground">{client.year}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Expertise */}
            <div>
              <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-4 border-b border-border pb-2">
                Expertise
              </h3>
              <ul className="space-y-1">
                {services.map((service) => (
                  <li key={service} className="text-sm">
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div>
              <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-4 border-b border-border pb-2">
                Social
              </h3>
              <ul className="space-y-1">
                {recognition.map((item) => (
                  <li key={item.award} className="text-sm flex justify-between gap-4">
                    <span>{item.award}</span>
                    <span className="text-muted-foreground">{item.year}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Ping */}
            <div>
              <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-4 border-b border-border pb-2">
                Ping
              </h3>
              <div className="space-y-2">
                <a
                  href="mailto:gauthier@ekouebla.com"
                  className="text-sm hover:opacity-70 transition-opacity flex items-center gap-2"
                >
                  <Mail size={14} />
                  gauthier@ekouebla.com
                </a>
                <p className="text-sm flex items-center gap-2 text-muted-foreground">
                  <MapPin size={14} />
                  Abidjan, Côte d'Ivoire
                </p>
                <div className="flex gap-2 pt-3">
                  <a
                    href="https://www.linkedin.com/in/gauthierekouebla/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 border border-border rounded-full hover:bg-foreground hover:text-background transition-all duration-300"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <FloatingNav />
    </>
  );
};

export default About;
