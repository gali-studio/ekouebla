import { Children, cloneElement, isValidElement, ReactNode, useEffect, useRef } from "react";

interface Props {
  children: ReactNode;
  stagger?: number;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

const ScrollReveal = ({ children, stagger = 0, className = "", as: Tag = "div" }: Props) => {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = stagger > 0 ? Array.from(el.children) as HTMLElement[] : [el as HTMLElement];
    items.forEach((c) => c.classList.add("reveal"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const target = e.target as HTMLElement;
            if (stagger > 0) {
              Array.from(target.children).forEach((c, i) => {
                setTimeout(() => (c as HTMLElement).classList.add("is-visible"), i * (stagger || 100));
              });
            } else {
              target.classList.add("is-visible");
            }
            io.unobserve(target);
          }
        });
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [stagger]);

  const Comp = Tag as any;
  return (
    <Comp ref={ref as any} className={className}>
      {children}
    </Comp>
  );
};

export default ScrollReveal;
