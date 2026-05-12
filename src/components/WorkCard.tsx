import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import CanvasArtwork from "@/components/CanvasArtwork";
import type { LoireWork, LoirePalette } from "@/data/loireWorks";

const PALETTES: Record<LoirePalette, [string, string, string]> = {
  warm: ["#1a0f07", "#c48050", "#f5edd8"],
  blue: ["#060c1a", "#2d6ccc", "#a8d0f8"],
  gold: ["#0d0a04", "#c9a020", "#f8f0c0"],
};

interface Props {
  work: LoireWork;
  size?: "large" | "small";
  className?: string;
}

const WorkCard = ({ work, size = "small", className = "" }: Props) => {
  const aspect = size === "large" ? "3 / 4" : "1 / 1";

  return (
    <Link to={`/work/${work.slug}`} className={`work-card group ${className}`} data-cursor="hover">
      <div className="canvas-wrap relative" style={{ aspectRatio: aspect }}>
        <CanvasArtwork
          palette={PALETTES[work.palette]}
          seed={work.seed}
          alt={work.title}
        />
        <div className="overlay" />
        <div className="arrow-badge">
          <ArrowUpRight size={14} strokeWidth={1.5} />
        </div>
        {work.status === "sold" && (
          <span
            className="absolute top-4 left-4 ui-text uppercase"
            style={{
              fontSize: 9,
              letterSpacing: "0.22em",
              color: "#fff",
              padding: "4px 10px",
              border: "1px solid rgba(255,255,255,0.6)",
              background: "rgba(15,14,12,0.35)",
              backdropFilter: "blur(4px)",
            }}
          >
            Vendu
          </span>
        )}
      </div>
      <div className="pt-5">
        <p
          className="ui-text uppercase mb-2"
          style={{ fontSize: 9, letterSpacing: "0.22em", color: "hsl(var(--muted-ink))" }}
        >
          {work.category}
        </p>
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-serif" style={{ fontSize: 22, fontWeight: 400, lineHeight: 1.15, color: "hsl(var(--ink))" }}>
            {work.title}
          </h3>
          <span
            className="ui-text shrink-0"
            style={{ fontSize: 11, color: "hsl(var(--muted-ink))" }}
          >
            {work.year}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default WorkCard;
