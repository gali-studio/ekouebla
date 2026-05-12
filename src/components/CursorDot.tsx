import { useEffect, useRef } from "react";

const CursorDot = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const label = labelRef.current!;

    let tx = 0, ty = 0;
    // Trail of recent positions for delayed ring follow (~80ms)
    const trail: { x: number; y: number; t: number }[] = [];

    const onMove = (e: MouseEvent) => {
      tx = e.clientX; ty = e.clientY;
      // Instant dot
      dot.style.transform = `translate(${tx - 2.5}px, ${ty - 2.5}px)`;
      trail.push({ x: tx, y: ty, t: performance.now() });
    };

    let raf = 0;
    const tick = () => {
      const now = performance.now();
      // Drop trail entries older than 80ms; use the oldest still-fresh point
      while (trail.length > 1 && now - trail[0].t > 80) trail.shift();
      const p = trail[0] ?? { x: tx, y: ty };
      ring.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const isImg = t.closest('.image-block, [data-cursor="image"]');
      const isInteractive = t.closest('a, button, [data-cursor="hover"], .card');
      if (isImg) {
        ring.classList.add("is-image");
        label.style.opacity = "1";
      } else if (isInteractive) {
        ring.classList.add("is-hover");
      }
    };
    const onOut = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('.image-block, [data-cursor="image"]')) {
        ring.classList.remove("is-image");
        label.style.opacity = "0";
      }
      if (t.closest('a, button, [data-cursor="hover"], .card')) {
        ring.classList.remove("is-hover");
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mouseout", onOut);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseout", onOut);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden>
        <span ref={labelRef} className="cursor-label">Voir</span>
      </div>
      <div ref={dotRef} className="cursor-dot" aria-hidden />
    </>
  );
};

export default CursorDot;
