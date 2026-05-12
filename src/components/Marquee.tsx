interface Props {
  items: string[];
  /** number of times to repeat the items inside ONE half of the track */
  repeat?: number;
}

const Marquee = ({ items, repeat = 3 }: Props) => {
  // Build one "half" of the track and render twice for seamless loop (-50%).
  const half = Array.from({ length: repeat }).flatMap(() => items);
  const sep = " · ";

  return (
    <div className="marquee" aria-label="Disciplines">
      <div className="marquee-track ui-text" style={{ fontSize: 12, fontWeight: 300, color: "hsl(var(--muted-ink))" }}>
        <span aria-hidden="false">
          {half.map((t, i) => (
            <span key={`a-${i}`}>
              {t}
              {sep}
            </span>
          ))}
        </span>
        <span aria-hidden="true">
          {half.map((t, i) => (
            <span key={`b-${i}`}>
              {t}
              {sep}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
};

export default Marquee;
