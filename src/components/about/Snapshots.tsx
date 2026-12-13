import type { ImageAsset } from "../../models/ImageAsset";
import { useLightbox } from "../../context/LightboxContext";
import { cx } from "../../utils/cx";
import { Icon } from "../ui/Icon";
import { Reveal } from "../ui/Reveal";
import styles from "./Snapshots.module.css";

interface SnapshotsProps {
  images: ImageAsset[];
}

export function Snapshots({ images }: SnapshotsProps) {
  const lightbox = useLightbox();

  return (
    <div className={styles.snapshots}>
      <header className={styles.head}>
        <Reveal>
          <span className={styles.kicker}>Beyond the studio</span>
          <h3 className={styles.title}>
            Drawing, travel <em>& community</em>
          </h3>
        </Reveal>
        <Reveal delay={100}>
          <p className={styles.text}>
            The moments that shape how I see landscapes: my own art, sketching in the field, a national conference and time
            with campus clubs.
          </p>
        </Reveal>
      </header>
      <div className={styles.mosaic}>
        {images.map((image, index) => (
          <Reveal key={image.id} delay={index * 90} className={cx(styles.cell, index === 0 && styles.tall)}>
            <button
              type="button"
              className={styles.tile}
              onClick={() => lightbox.open(images, index)}
              aria-label={`Open photo: ${image.title}`}
            >
              <img
                src={image.thumb}
                srcSet={image.srcSet}
                sizes="(max-width: 900px) 100vw, 34vw"
                alt={image.alt}
                style={{ objectPosition: image.focus }}
                loading="lazy"
                decoding="async"
              />
              <span className={styles.overlay}>
                <span className={styles.tileTitle}>{image.title}</span>
                <span className={styles.tileCaption}>{image.caption}</span>
              </span>
              <span className={styles.zoom} aria-hidden="true">
                <Icon name="expand" size={15} />
              </span>
            </button>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
