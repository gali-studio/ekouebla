import workFantasia from "@/assets/work-fantasia.jpg";
import workKekeli from "@/assets/work-kekeli.jpg";
import workAscension from "@/assets/work-ascension.png";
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

export const loireWorks: LoireWork[] = [
  {
    slug: "memoire-du-golfe",
    title: "Mémoire du Golfe",
    category: "Peinture",
    medium: "Huile sur toile",
    year: "2024",
    priceLabel: "€2 800",
    priceEUR: 2800,
    status: "available",
    series: "Golfe de Guinée",
    dimensions: "150 × 200 cm",
    edition: "Pièce unique",
    description:
      "Une lecture lente du littoral atlantique, où la mémoire des marées se dépose en couches superposées de pigment et de lumière.",
    palette: "warm",
    seed: 11,
    image: workKekeli,
  },
  {
    slug: "abidjan-nuit-bleue",
    title: "Abidjan Nuit Bleue",
    category: "Peinture",
    medium: "Acrylique sur toile",
    year: "2023",
    priceLabel: "€1 900",
    priceEUR: 1900,
    status: "available",
    series: "Cités",
    dimensions: "120 × 150 cm",
    edition: "Pièce unique",
    description:
      "Le bleu profond d'Abidjan après la pluie : néons, lagunes, silhouettes — une orchestration silencieuse de la ville à minuit.",
    palette: "blue",
    seed: 23,
    image: workAscension,
  },
  {
    slug: "dignite-i",
    title: "Dignité I",
    category: "Encre & Or",
    medium: "Encre de Chine et feuille d'or sur papier",
    year: "2024",
    priceLabel: "€1 200",
    priceEUR: 1200,
    status: "sold",
    series: "Dignité",
    dimensions: "80 × 120 cm",
    edition: "1/1",
    description:
      "Premier d'une série sur la verticalité humaine. L'or n'est pas ornement — il est posture, axe, refus de la courbure.",
    palette: "gold",
    seed: 47,
    image: workTar,
  },
  {
    slug: "lagos-fragments",
    title: "Lagos Fragments",
    category: "Peinture",
    medium: "Techniques mixtes sur toile",
    year: "2023",
    priceLabel: "€2 200",
    priceEUR: 2200,
    status: "available",
    series: "Cités",
    dimensions: "140 × 180 cm",
    edition: "Pièce unique",
    description:
      "Lagos comme un poème déchiré et recomposé : éclats d'enseignes, fragments de visages, vibration constante du marché.",
    palette: "warm",
    seed: 59,
    image: workFantasia,
  },
  {
    slug: "portrait-du-possible",
    title: "Portrait du Possible",
    category: "Acrylique",
    medium: "Acrylique sur toile",
    year: "2024",
    priceLabel: "€3 400",
    priceEUR: 3400,
    status: "available",
    series: "Figures",
    dimensions: "180 × 220 cm",
    edition: "Pièce unique",
    description:
      "Un visage en suspension, ni passé ni futur — l'instant exact où la possibilité devient forme.",
    palette: "blue",
    seed: 71,
    image: workGnamienNkou,
  },
  {
    slug: "archipel",
    title: "Archipel",
    category: "Encre",
    medium: "Encre sur papier marouflé",
    year: "2022",
    priceLabel: "€980",
    priceEUR: 980,
    status: "sold",
    series: "Cartographies",
    dimensions: "70 × 100 cm",
    edition: "1/1",
    description:
      "Cartographie imaginaire d'îles intérieures — chaque tache d'encre est une terre que l'on n'atteindra jamais tout à fait.",
    palette: "gold",
    seed: 83,
    image: workWaves,
  },
  {
    slug: "medi",
    title: "Medi",
    category: "Peinture",
    medium: "Acrylique sur toile",
    year: "2019",
    priceLabel: "€1 600",
    priceEUR: 1600,
    status: "available",
    series: "Champs Chromatiques",
    dimensions: "100 × 100 cm",
    edition: "Pièce unique",
    description:
      "Étude de tension entre champs colorés. Rouge, vert et orange orchestrés autour d'un point central — un dialogue sur l'équilibre chromatique.",
    palette: "warm",
    seed: 97,
    image: workMedi,
  },
  {
    slug: "xes",
    title: "XES",
    category: "Édition",
    medium: "Impression pigmentaire — papier FineArt",
    year: "2024",
    priceLabel: "€850",
    priceEUR: 850,
    status: "available",
    series: "Signes",
    dimensions: "70 × 100 cm",
    edition: "1/5",
    description:
      "Exploration du symbole comme langage. Deux cercles, une barre, un point — la géométrie comme syntaxe première de l'identité.",
    palette: "blue",
    seed: 109,
    image: workXes,
  },
];

export const getLoireWork = (slug: string) =>
  loireWorks.find((w) => w.slug === slug);
