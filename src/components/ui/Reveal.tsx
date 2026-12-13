import type { CSSProperties, ReactNode } from "react";
import { useInView } from "../../hooks/useInView";
import { cx } from "../../utils/cx";

type RevealVariant = "up" | "fade" | "scale" | "left" | "right";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  variant?: RevealVariant;
  className?: string;
  threshold?: number;
}

export function Reveal({ children, delay = 0, variant = "up", className, threshold }: RevealProps) {
  const [ref, visible] = useInView<HTMLDivElement>({ threshold });
  const style = { "--delay": `${delay}ms` } as CSSProperties;

  return (
    <div ref={ref} className={cx("reveal", visible && "is-visible", className)} data-variant={variant} style={style}>
      {children}
    </div>
  );
}
