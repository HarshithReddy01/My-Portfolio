import { useState, type CSSProperties } from "react";
import type { Hotspot, Scheme } from "../../models/Project";
import { cx } from "../../utils/cx";
import { Icon } from "../ui/Icon";
import styles from "./PlanMap.module.css";

interface PlanMapProps {
  scheme: Scheme;
  onOpenImage: (imageId: string) => void;
  onOpenPlan: () => void;
}

export function PlanMap({ scheme, onOpenImage, onOpenPlan }: PlanMapProps) {
  const [activeSpot, setActiveSpot] = useState<number | null>(null);

  const open = (spot: Hotspot) => {
    if (spot.imageId) {
      onOpenImage(spot.imageId);
    } else {
      onOpenPlan();
    }
  };

  const placement = (spot: Hotspot) =>
    cx(spot.y < 24 && styles.below, spot.x > 78 && styles.alignRight, spot.x < 22 && styles.alignLeft);

  return (
    <figure className={styles.map}>
      <div className={styles.canvas}>
        <img
          className={styles.plan}
          src={scheme.plan.thumb}
          srcSet={scheme.plan.srcSet}
          sizes="(max-width: 960px) 100vw, 62vw"
          alt={scheme.plan.alt}
          width={scheme.plan.width}
          height={scheme.plan.height}
          loading="lazy"
          decoding="async"
        />
        {scheme.hotspots.map((spot, index) => (
          <button
            key={spot.label}
            type="button"
            className={cx(styles.spot, activeSpot === index && styles.spotActive, placement(spot))}
            style={{ left: `${spot.x}%`, top: `${spot.y}%`, "--i": index } as CSSProperties}
            onMouseEnter={() => setActiveSpot(index)}
            onMouseLeave={() => setActiveSpot(null)}
            onFocus={() => setActiveSpot(index)}
            onBlur={() => setActiveSpot(null)}
            onClick={() => open(spot)}
            aria-label={`${index + 1}. ${spot.label}${spot.imageId ? ", open perspective" : ""}`}
          >
            <span className={styles.pulse} aria-hidden="true" />
            <span className={styles.dot} aria-hidden="true">
              {index + 1}
            </span>
            <span className={styles.label} aria-hidden="true">
              {spot.label}
              <small>View perspective</small>
            </span>
          </button>
        ))}
        <button type="button" className={styles.expand} onClick={onOpenPlan}>
          <Icon name="expand" size={15} />
          Full plan
        </button>
      </div>
      <figcaption className={styles.caption}>
        <span>{scheme.title} · master plan</span>
        <span className={styles.hint}>
          <Icon name="cursor" size={14} />
          Select a marker or a place below
        </span>
      </figcaption>
      <ol className={styles.legend} aria-label={`${scheme.title} places`}>
        {scheme.hotspots.map((spot, index) => (
          <li key={spot.label}>
            <button
              type="button"
              className={cx(styles.legendButton, activeSpot === index && styles.legendActive)}
              onMouseEnter={() => setActiveSpot(index)}
              onMouseLeave={() => setActiveSpot(null)}
              onFocus={() => setActiveSpot(index)}
              onBlur={() => setActiveSpot(null)}
              onClick={() => open(spot)}
            >
              <span className={styles.legendNumber}>{index + 1}</span>
              {spot.label}
            </button>
          </li>
        ))}
      </ol>
    </figure>
  );
}
