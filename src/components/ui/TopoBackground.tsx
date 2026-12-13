import { useEffect, useMemo, useRef, type CSSProperties } from "react";
import { ContourField, type ContourPeak } from "../../services/ContourField";
import { cx } from "../../utils/cx";
import styles from "./TopoBackground.module.css";

interface TopoBackgroundProps {
  tone?: "light" | "dark";
  seed?: number;
  peaks?: ContourPeak[];
  interactive?: boolean;
  className?: string;
}

const DEFAULT_PEAKS: ContourPeak[] = [
  { x: 1130, y: 250, radius: 560, rings: 17 },
  { x: 210, y: 830, radius: 430, rings: 12, stretchX: 1.35, stretchY: 0.78 },
  { x: 700, y: 1060, radius: 330, rings: 8, stretchX: 1.5, stretchY: 0.7 },
];

export function TopoBackground({ tone = "light", seed = 11, peaks = DEFAULT_PEAKS, interactive = true, className }: TopoBackgroundProps) {
  const ref = useRef<HTMLDivElement>(null);
  const groups = useMemo(() => {
    const lines = new ContourField(peaks, seed).build();
    return peaks.map((_, index) => lines.filter((line) => line.peak === index));
  }, [peaks, seed]);

  useEffect(() => {
    const node = ref.current;
    if (!node || !interactive) {
      return;
    }
    if (window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) {
      return;
    }
    let frame = 0;
    let x = 0;
    let y = 0;

    const apply = () => {
      frame = 0;
      node.style.setProperty("--px", x.toFixed(3));
      node.style.setProperty("--py", y.toFixed(3));
    };

    const onMove = (event: PointerEvent) => {
      x = event.clientX / window.innerWidth - 0.5;
      y = event.clientY / window.innerHeight - 0.5;
      if (!frame) {
        frame = window.requestAnimationFrame(apply);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.cancelAnimationFrame(frame);
    };
  }, [interactive]);

  return (
    <div ref={ref} className={cx(styles.topo, tone === "dark" ? styles.dark : styles.light, className)} aria-hidden="true">
      <svg className={styles.svg} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        {groups.map((group, groupIndex) => (
          <g key={groupIndex} className={styles.group} style={{ "--depth": groupIndex + 1 } as CSSProperties}>
            {group.map((line, order) => (
              <path
                key={line.id}
                d={line.d}
                pathLength={1}
                className={cx(styles.line, line.emphasis && styles.emphasis)}
                style={{ "--i": order + groupIndex * 4 } as CSSProperties}
              />
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
}
