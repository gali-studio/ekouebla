import workFantasia from "@/assets/work-fantasia.jpg";
import workKekeli from "@/assets/work-kekeli.jpg";
import workAscension from "@/assets/work-ascension.png";
import workMedi from "@/assets/work-medi.png";
import workTar from "@/assets/work-tar.png";
import workXes from "@/assets/work-xes.png";
import workCelestino from "@/assets/work-celestino.jpg";
import workCelestino2 from "@/assets/work-celestino-2.jpg";
import workCelestino3 from "@/assets/work-celestino-3.png";
import workCelestino4 from "@/assets/work-celestino-4.jpg";
import workCelestino5 from "@/assets/work-celestino-5.jpg";
import workCelestino6 from "@/assets/work-celestino-6.jpg";
import workCelestino7 from "@/assets/work-celestino-7.jpg";
import workCelestino8 from "@/assets/work-celestino-8.png";
import workCelestino9 from "@/assets/work-celestino-9.png";
import workCip from "@/assets/work-cip.jpg";
import workCip1 from "@/assets/work-cip-1.jpg";
import workCip2 from "@/assets/work-cip-2.png";
import workCip3 from "@/assets/work-cip-3.jpg";
import workCip4 from "@/assets/work-cip-4.png";
import workCip5 from "@/assets/work-cip-5.png";
import workCip6 from "@/assets/work-cip-6.jpg";
import workCip7 from "@/assets/work-cip-7.jpg";
import workCip8 from "@/assets/work-cip-8.jpg";
import workL4c from "@/assets/work-l4c.jpg";
import workL4c1 from "@/assets/work-l4c-1.jpg";
import workL4c2 from "@/assets/work-l4c-2.jpg";
import workL4c3 from "@/assets/work-l4c-3.jpg";
import workL4c4 from "@/assets/work-l4c-4.jpg";
import workL4c5 from "@/assets/work-l4c-5.jpg";
import workL4c6 from "@/assets/work-l4c-6.jpg";
import workL4c7 from "@/assets/work-l4c-7.jpg";
import workL4c8 from "@/assets/work-l4c-8.jpg";
import workL4c9 from "@/assets/work-l4c-9.jpg";

export interface Project {
  id: string;
  title: string;
  tags: string[];
  description: string;
  year: string;
  client?: string;
  images: string[];
  color: string;
  aspectRatio: 'portrait' | 'landscape' | 'square';
}

export const projects: Project[] = [
  {
    id: "fantasia",
    title: "Fantasía",
    tags: ["Idea", "digitalart", "abstract"],
    description: "Fantasía explore la naissance de l'idée comme processus organique et douloureux. L'idée est le premier geste viable. La pensée qui a survécu à elle-même.",
    year: "2020",
    client: "Personal Project",
    images: [workFantasia],
    color: "#B0202A",
    aspectRatio: "portrait"
  },
  {
    id: "kekeli",
    title: "Kekeli",
    tags: ["digitalart", "surreal", "landscape"],
    description: "Kekeli — « lumière » en éwé — fait dialoguer un cadre suspendu et un soleil couchant sur les dunes. Une méditation visuelle sur la frontière entre le réel et le rêve, entre l'ici et l'ailleurs.",
    year: "2021",
    client: "Personal Project",
    images: [workKekeli],
    color: "#E8A33D",
    aspectRatio: "portrait"
  },
  {
    id: "ascension",
    title: "Ascension",
    tags: ["illustration", "digitalart", "minimal"],
    description: "Ascension est une vue silencieuse vers l'inatteignable. Une tour, deux astres, et l'idée que toute hauteur est d'abord une question d'angle. Le minimalisme comme exercice de gravité.",
    year: "2022",
    client: "Personal Project",
    images: [workAscension],
    color: "#1B2A4E",
    aspectRatio: "portrait"
  },
  {
    id: "medi",
    title: "Medi",
    tags: ["abstract", "geometry", "color"],
    description: "Medi est une étude de tension entre champs colorés. Inspirée des principes de Josef Albers, la composition orchestre rouge, vert et orange autour d'un point central — un dialogue sur l'équilibre et l'interaction chromatique.",
    year: "2019",
    client: "Personal Project",
    images: [workMedi],
    color: "#D6322A",
    aspectRatio: "portrait"
  },
  {
    id: "tar",
    title: "Tar",
    tags: ["typography", "experimental", "poster"],
    description: "Tar est un manifeste typographique. Le mot « art » se répète, s'efface, se révèle. Un seul accent jaune suffit à faire émerger le sens dans la masse — preuve que la nuance vaut plus que le volume.",
    year: "2023",
    client: "Personal Project",
    images: [workTar],
    color: "#1A1A1A",
    aspectRatio: "portrait"
  },
  {
    id: "xes",
    title: "XES",
    tags: ["branding", "minimal", "symbol"],
    description: "XES est une exploration du symbole comme langage. Trois formes élémentaires — deux cercles, une barre, un point — composent une marque sans mot. La géométrie comme syntaxe première de l'identité.",
    year: "2024",
    client: "Personal Project",
    images: [workXes],
    color: "#1E3A8A",
    aspectRatio: "portrait"
  },
  {
    id: "celestino",
    title: "Celestino",
    tags: ["branding", "packaging", "luxury"],
    description: "Celestino est une identité de marque pour un cigare premium « Made in Nicaragua ». Entre héritage et gravitas, le projet articule un monogramme sculpté, une typographie ornementale et une palette dramatique — rouge volcanique, noir profond, or — pour incarner la rareté et la combustion lente du rituel.",
    year: "2019",
    client: "Celestino Cigars",
    images: [workCelestino, workCelestino8, workCelestino3, workCelestino4, workCelestino5, workCelestino6, workCelestino7, workCelestino9, workCelestino2],
    color: "#A11D1D",
    aspectRatio: "square"
  },
  {
    id: "cip",
    title: "CIP",
    tags: ["branding", "identity", "industrial"],
    description: "CIP — Compagnie Ivoirienne de Polymères — incarne la promesse « L'avenir prend forme ». Le monogramme, sculpté à partir d'hexagones évoquant la structure chimique des polymères et l'oreille de l'éléphant, articule héritage ivoirien et rigueur industrielle. Une palette tricolore — bleu nuit, orange, vert — orchestre une identité robuste, déclinée du badge à l'uniforme.",
    year: "2024",
    client: "Compagnie Ivoirienne de Polymères",
    images: [workCip, workCip1, workCip2, workCip3, workCip4, workCip5, workCip6, workCip7, workCip8],
    color: "#1B2A4E",
    aspectRatio: "square"
  },
  {
    id: "live-4-christ",
    title: "Live 4 Christ",
    tags: ["branding", "apparel", "identity"],
    description: "Live 4 Christ — le minimalisme à la quête de la foi. Une identité conçue pour parler à tous sans rien imposer : le monogramme L4C, système géométrique plutôt que symbole ostentatoire, articule sept blocs horizontaux (les sept jours de la Création) et trois blocs verticaux (la Sainte Trinité) en un rectangle stable, lisible comme marque streetwear contemporaine et, pour qui en connaît les clés, comme manifeste spirituel.",
    year: "2023",
    client: "Live 4 Christ",
    images: [workL4c, workL4c1, workL4c2, workL4c3, workL4c4, workL4c5, workL4c6, workL4c7, workL4c8, workL4c9],
    color: "#000000",
    aspectRatio: "square"
  }
];

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(project => project.id === id);
};

// Get unique categories from all project tags
export const getCategories = (): string[] => {
  const allTags = projects.flatMap(project => project.tags);
  return [...new Set(allTags)];
};
