import workFantasia from "@/assets/work-fantasia.jpg";
import workKekeli from "@/assets/work-kekeli.jpg";
import workAscension from "@/assets/work-ascension.png";
import workMedi from "@/assets/work-medi.jpg";
import workTar from "@/assets/work-tar.jpg";
import workXes from "@/assets/work-xes.jpg";
import workGnamienNkou from "@/assets/work-gnamien-nkou.jpg";
import workWaves from "@/assets/work-waves.jpg";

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
  // Données galerie / boutique
  series: string;
  medium: string;
  dimensions: string;
  edition: string;
  priceEUR: number;
  priceXOF: number;
  status: 'available' | 'sold' | 'reserved';
}

const COMMON = {
  medium: "Impression d'art pigmentaire — papier Hahnemühle FineArt",
  dimensions: "200 × 200 cm",
  edition: "Édition limitée — 1/5",
  priceEUR: 1000,
  priceXOF: 690000,
  status: "available" as const,
};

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
    aspectRatio: "portrait",
    series: "Genèses",
    ...COMMON,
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
    aspectRatio: "portrait",
    series: "Terres & Mers",
    ...COMMON,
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
    aspectRatio: "portrait",
    series: "Élévations",
    ...COMMON,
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
    aspectRatio: "portrait",
    series: "Champs Chromatiques",
    ...COMMON,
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
    aspectRatio: "portrait",
    series: "Manifestes",
    ...COMMON,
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
    aspectRatio: "portrait",
    series: "Signes",
    ...COMMON,
  },
  {
    id: "gnamien-nkou",
    title: "Gnamien Nkou",
    tags: ["digitalart", "surreal", "cosmic"],
    description: "Gnamien Nkou — « l'œil de Dieu » en akan — capture la Terre comme une pupille cosmique. Une méditation sur le regard divin posé sur le monde, où l'humanité tient dans une iris turquoise.",
    year: "2023",
    client: "Personal Project",
    images: [workGnamienNkou],
    color: "#0D9488",
    aspectRatio: "portrait",
    series: "Cosmogonies",
    ...COMMON,
  },
  {
    id: "waves",
    title: "Waves",
    tags: ["digitalart", "surreal", "motion"],
    description: "Waves replie l'horizon sur lui-même. Le surfeur glisse à l'intérieur d'un soleil enroulé, là où la vague devient orbite. Une étude du mouvement comme cycle infini.",
    year: "2024",
    client: "Personal Project",
    images: [workWaves],
    color: "#C2691A",
    aspectRatio: "portrait",
    series: "Cycles",
    ...COMMON,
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

// Get unique series
export const getSeries = (): string[] => {
  return [...new Set(projects.map(p => p.series))];
};

// Format price helpers
export const formatEUR = (n: number) => `${n.toLocaleString("fr-FR")} €`;
export const formatXOF = (n: number) => `${n.toLocaleString("fr-FR")} F CFA`;
