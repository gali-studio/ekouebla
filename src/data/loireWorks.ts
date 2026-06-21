import workFantasia from "@/assets/work-fantasia.jpg";
import workKekeli from "@/assets/work-kekeli.jpg";
import workMedi from "@/assets/work-medi.jpg";
import workTar from "@/assets/work-tar.jpg";
import workXes from "@/assets/work-xes.jpg";
import workGnamienNkou from "@/assets/work-gnamien-nkou.jpg";
import workWaves from "@/assets/work-waves.jpg";

export type LoirePalette = "warm" | "blue" | "gold";

export interface LoireWork {
  slug: string;
  title: string;
  category: string;
  medium: string;
  year: string;
  priceLabel: string;
  priceEUR: number;
  status: "available" | "sold";
  series: string;
  dimensions: string;
  edition: string;
  description: string;
  palette: LoirePalette;
  seed: number;
  image: string;
}

const COMMON = {
  category: "Digital Artwork",
  medium: "Digital Artwork — imprimable sur toile",
  dimensions: "Format A2 (42 × 59,4 cm)",
  edition: "Œuvre unique — Certificat d'authenticité fourni",
  priceLabel: "€1 500",
  priceEUR: 1500,
  status: "available" as const,
};

export const loireWorks: LoireWork[] = [
  {
    slug: "memoire-du-golfe",
    title: "Mémoire du Golfe",
    year: "2024",
    series: "Golfe de Guinée",
    description:
      "Une lecture lente du littoral atlantique, où la mémoire des marées se dépose en couches superposées de pigment et de lumière.",
    palette: "warm",
    seed: 11,
    image: workKekeli,
    ...COMMON,
  },
  {
    slug: "dignite-i",
    title: "Dignité I",
    year: "2024",
    series: "Dignité",
    description:
      "Premier d'une série sur la verticalité humaine. L'or n'est pas ornement — il est posture, axe, refus de la courbure.",
    palette: "gold",
    seed: 47,
    image: workTar,
    ...COMMON,
  },
  {
    slug: "lagos-fragments",
    title: "Lagos Fragments",
    year: "2023",
    series: "Cités",
    description:
      "Lagos comme un poème déchiré et recomposé : éclats d'enseignes, fragments de visages, vibration constante du marché.",
    palette: "warm",
    seed: 59,
    image: workFantasia,
    ...COMMON,
  },
  {
    slug: "portrait-du-possible",
    title: "Portrait du Possible",
    year: "2024",
    series: "Figures",
    description:
      "Un visage en suspension, ni passé ni futur — l'instant exact où la possibilité devient forme.",
    palette: "blue",
    seed: 71,
    image: workGnamienNkou,
    ...COMMON,
  },
  {
    slug: "archipel",
    title: "Archipel",
    year: "2022",
    series: "Cartographies",
    description:
      "Cartographie imaginaire d'îles intérieures — chaque tache d'encre est une terre que l'on n'atteindra jamais tout à fait.",
    palette: "gold",
    seed: 83,
    image: workWaves,
    ...COMMON,
  },
  {
    slug: "medi",
    title: "Medi",
    year: "2019",
    series: "Champs Chromatiques",
    description:
      "Étude de tension entre champs colorés. Rouge, vert et orange orchestrés autour d'un point central — un dialogue sur l'équilibre chromatique.",
    palette: "warm",
    seed: 97,
    image: workMedi,
    ...COMMON,
  },
  {
    slug: "xes",
    title: "XES",
    year: "2024",
    series: "Signes",
    description:
      "Exploration du symbole comme langage. Deux cercles, une barre, un point — la géométrie comme syntaxe première de l'identité.",
    palette: "blue",
    seed: 109,
    image: workXes,
    ...COMMON,
  },
];

export const getLoireWork = (slug: string) =>
  loireWorks.find((w) => w.slug === slug);
