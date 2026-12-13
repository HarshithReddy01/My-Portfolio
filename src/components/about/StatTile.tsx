import type { CSSProperties } from "react";
import type { Stat } from "../../models/Stat";
import { useCountUp } from "../../hooks/useCountUp";
import { useInView } from "../../hooks/useInView";
import { cx } from "../../utils/cx";
import styles from "./About.module.css";

interface StatTileProps {
  stat: Stat;
  index: number;
}

export function StatTile({ stat, index }: StatTileProps) {
  const [ref, visible] = useInView<HTMLDivElement>({ threshold: 0.4 });
  const value = useCountUp(stat.value, visible, 1500 + index * 150);

  return (
    <div
      ref={ref}
      className={cx("reveal", visible && "is-visible", styles.stat)}
      style={{ "--delay": `${index * 110}ms` } as CSSProperties}
    >
      <span className={styles.statValue} aria-hidden="true">
        {stat.format(value)}
      </span>
      <span className="visually-hidden">{stat.finalText}</span>
      <span className={styles.statLabel}>{stat.label}</span>
      <span className={styles.statDetail}>{stat.detail}</span>
    </div>
  );
}
