import { useEffect, useState, type CSSProperties } from "react";
import type { ImageAsset } from "../../models/ImageAsset";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { cx } from "../../utils/cx";
import styles from "./ArchSlideshow.module.css";

interface ArchSlideshowProps {
  images: ImageAsset[];
  interval?: number;
}

export function ArchSlideshow({ images, interval = 5600 }: ArchSlideshowProps) {
  const [active, setActive] = useState(0);
  const [hidden, setHidden] = useState(false);
  const reduced = usePrefersReducedMotion();
  const current = images[active];

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (reduced || hidden || images.length < 2) {
      return;
    }
    const timer = window.setTimeout(() => setActive((value) => (value + 1) % images.length), interval);
    return () => window.clearTimeout(timer);
  }, [active, reduced, hidden, images.length, interval]);

  return (
    <figure className={styles.slideshow}>
      <span className={styles.frameLine} aria-hidden="true" />
      <div className={styles.arch}>
        {images.map((image, index) => (
          <img
            key={image.id}
            src={image.src}
            srcSet={image.srcSet}
            sizes="(max-width: 960px) 380px, 430px"
            alt={index === active ? image.alt : ""}
            aria-hidden={index !== active}
            className={cx(styles.slide, index === active && styles.active)}
            style={{ objectPosition: image.focus }}
            loading={index === 0 ? "eager" : "lazy"}
            fetchPriority={index === 0 ? "high" : "low"}
            decoding="async"
          />
        ))}
        <div className={styles.shade} aria-hidden="true" />
        <figcaption className={styles.caption}>
          <span className={styles.captionLabel}>From the Thunder Hill visioning</span>
          <span key={current.id} className={styles.captionText}>
            {current.caption}
          </span>
        </figcaption>
      </div>
      <div className={styles.dots}>
        {images.map((image, index) => (
          <button
            key={image.id}
            type="button"
            className={cx(styles.dot, index === active && styles.dotActive, !reduced && styles.timed)}
            style={{ "--duration": `${interval}ms` } as CSSProperties}
            onClick={() => setActive(index)}
            aria-label={`Show drawing ${index + 1} of ${images.length}`}
            aria-pressed={index === active}
          >
            <span className={styles.bar}>
              <span key={index === active ? `${image.id}-${active}` : image.id} className={styles.fill} />
            </span>
          </button>
        ))}
      </div>
    </figure>
  );
}
