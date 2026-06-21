import { useEffect } from "react";
import { X } from "lucide-react";
import type { LoireWork } from "@/data/loireWorks";

interface Props {
  open: boolean;
  onClose: () => void;
  work: LoireWork;
}

const ViewInRoomModal = ({ open, onClose, work }: Props) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-end justify-center p-0">
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-10 p-3 text-white/80 hover:text-white transition"
        aria-label="Fermer"
      >
        <X size={20} />
      </button>

      <p
        className="absolute top-6 left-6 ui-text uppercase text-white/60"
        style={{ fontSize: 10, letterSpacing: "0.28em" }}
      >
        Voir dans une pièce — {work.title}
      </p>

      {/* Room scene */}
      <div className="w-full h-full relative overflow-hidden">
        {/* Wall gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #ddd6cb 0%, #c8bfb1 55%, #6b6259 55%, #4a4239 100%)",
          }}
        />
        {/* Soft floor shadow */}
        <div
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            bottom: "6%",
            width: "48%",
            height: "40px",
            background: "radial-gradient(ellipse at center, rgba(0,0,0,0.45) 0%, transparent 70%)",
            filter: "blur(8px)",
          }}
        />
        {/* Artwork hung on wall */}
        <div
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            top: "12%",
            width: "min(34vw, 420px)",
            aspectRatio: "3 / 4",
            boxShadow: "0 60px 80px -30px rgba(0,0,0,0.55), 0 0 0 8px #fff inset",
            background: "#fff",
            padding: "10px",
          }}
        >
          <img src={work.image} alt={work.title} className="w-full h-full object-contain" />
        </div>
        {/* Scale reference — silhouette of a person */}
        <div
          className="absolute"
          style={{
            left: "calc(50% + 280px)",
            bottom: "8%",
            width: "60px",
            height: "180px",
            background: "rgba(0,0,0,0.55)",
            clipPath:
              "polygon(40% 0, 60% 0, 65% 18%, 60% 35%, 75% 70%, 70% 100%, 30% 100%, 25% 70%, 40% 35%, 35% 18%)",
          }}
          aria-hidden
        />
      </div>
    </div>
  );
};

export default ViewInRoomModal;
