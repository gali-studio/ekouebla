import { useEffect, useRef } from "react";

type Palette = [string, string, string];

interface Props {
  palette: Palette;
  seed?: number;
  width?: number;
  height?: number;
  className?: string;
  alt?: string;
}

/* Deterministic mulberry32 PRNG */
const rng = (seed: number) => {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const hexToRgb = (h: string) => {
  const m = h.replace("#", "");
  return [
    parseInt(m.slice(0, 2), 16),
    parseInt(m.slice(2, 4), 16),
    parseInt(m.slice(4, 6), 16),
  ];
};

const rgba = (h: string, a: number) => {
  const [r, g, b] = hexToRgb(h);
  return `rgba(${r},${g},${b},${a})`;
};

/**
 * Abstract painted artwork — layered translucent strokes from a 3-color palette.
 * Stable per (seed, palette).
 */
const CanvasArtwork = ({
  palette,
  seed = 7,
  width = 800,
  height = 1000,
  className,
  alt = "",
}: Props) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = width * dpr;
    c.height = height * dpr;
    const ctx = c.getContext("2d")!;
    ctx.scale(dpr, dpr);
    const r = rng(seed);

    /* Ground wash — vertical gradient between deep & mid */
    const grd = ctx.createLinearGradient(0, 0, 0, height);
    grd.addColorStop(0, palette[0]);
    grd.addColorStop(0.55, palette[1]);
    grd.addColorStop(1, palette[2]);
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, width, height);

    /* Soft horizon glow */
    const glow = ctx.createRadialGradient(
      width * (0.3 + r() * 0.4),
      height * (0.35 + r() * 0.3),
      10,
      width * 0.5,
      height * 0.5,
      Math.max(width, height) * 0.7
    );
    glow.addColorStop(0, rgba(palette[2], 0.45));
    glow.addColorStop(1, rgba(palette[0], 0));
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    /* Sweeping translucent strokes */
    const strokes = 38;
    for (let i = 0; i < strokes; i++) {
      const colorIdx = Math.floor(r() * 3);
      ctx.strokeStyle = rgba(palette[colorIdx], 0.05 + r() * 0.18);
      ctx.lineWidth = 6 + r() * 70;
      ctx.lineCap = "round";
      ctx.beginPath();
      const startX = -50 + r() * (width + 100);
      const startY = -30 + r() * (height + 60);
      const cp1x = startX + (r() - 0.5) * width * 0.8;
      const cp1y = startY + (r() - 0.5) * height * 0.6;
      const cp2x = startX + (r() - 0.5) * width;
      const cp2y = startY + (r() - 0.5) * height;
      const endX = startX + (r() - 0.5) * width * 1.4;
      const endY = startY + (r() - 0.5) * height * 1.2;
      ctx.moveTo(startX, startY);
      ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, endX, endY);
      ctx.stroke();
    }

    /* Speckle grain — paper texture */
    for (let i = 0; i < 1400; i++) {
      const a = 0.02 + r() * 0.06;
      ctx.fillStyle = rgba(r() > 0.5 ? palette[2] : palette[0], a);
      const x = r() * width;
      const y = r() * height;
      ctx.fillRect(x, y, 1.4, 1.4);
    }

    /* Single bold gestural arc — focal "signature" stroke */
    ctx.strokeStyle = rgba(palette[1], 0.55);
    ctx.lineWidth = 2 + r() * 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    const ax = width * (0.15 + r() * 0.2);
    const ay = height * (0.7 + r() * 0.2);
    ctx.moveTo(ax, ay);
    ctx.bezierCurveTo(
      width * 0.5, height * (0.1 + r() * 0.2),
      width * 0.85, height * (0.4 + r() * 0.2),
      width * 0.9, height * 0.85
    );
    ctx.stroke();

    /* Varnish layer — subtle top-to-bottom gloss */
    const varnish = ctx.createLinearGradient(0, 0, 0, height);
    varnish.addColorStop(0, "rgba(255,255,255,0.06)");
    varnish.addColorStop(0.5, "rgba(255,255,255,0.02)");
    varnish.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = varnish;
    ctx.fillRect(0, 0, width, height);
  }, [palette, seed, width, height]);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={alt}
      className={className}
      style={{ width: "100%", height: "100%", display: "block" }}
    />
  );
};

export default CanvasArtwork;
