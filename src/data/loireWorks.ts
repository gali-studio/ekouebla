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
  },
];

export const getLoireWork = (slug: string) =>
  loireWorks.find((w) => w.slug === slug);
