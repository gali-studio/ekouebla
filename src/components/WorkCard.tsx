import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { LoireWork } from "@/data/loireWorks";

interface Props {
  work: LoireWork;
  size?: "large" | "small";
  className?: string;
}

const WorkCard = ({ work, size = "small", className = "" }: Props) => {
  const aspect = size === "large" ? "3 / 4" : "1 / 1";

  return (
    <Link to={`/work/${work.slug}`} className={`work-card group ${className}`} data-cursor="hover">
      <div className="canvas-wrap relative overflow-hidden" style={{ aspectRatio: aspect }}>
        <img
          src={work.image}
          alt={work.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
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
