import type { CSSProperties } from "react";
import type { ImageAsset } from "../../models/ImageAsset";
import type { ProcessStep } from "../../models/Project";
import { useLightbox } from "../../context/LightboxContext";
import { useInView } from "../../hooks/useInView";
import { cx } from "../../utils/cx";
import { Icon } from "../ui/Icon";
import { Reveal } from "../ui/Reveal";
import styles from "./ProcessSteps.module.css";

interface ProcessStepsProps {
  steps: ProcessStep[];
  photos: ImageAsset[];
}

export function ProcessSteps({ steps, photos }: ProcessStepsProps) {
  const [ref, visible] = useInView<HTMLOListElement>({ threshold: 0.25 });
  const lightbox = useLightbox();

  return (
    <>
      <ol ref={ref} className={cx(styles.steps, visible && styles.visible)}>
        {steps.map((step, index) => (
          <li key={step.title} className={styles.step} style={{ "--i": index } as CSSProperties}>
            <span className={styles.badge}>
              <Icon name={step.icon} size={22} />
            </span>
            <h4 className={styles.title}>{step.title}</h4>
            <p className={styles.text}>{step.text}</p>
          </li>
        ))}
      </ol>
      <div className={styles.photos}>
        {photos.map((photo, index) => (
          <Reveal key={photo.id} delay={index * 90}>
            <button type="button" className={styles.photo} onClick={() => lightbox.open(photos, index)} aria-label={`Open photo: ${photo.caption}`}>
              <img
                src={photo.thumb}
                srcSet={photo.srcSet}
                sizes="(max-width: 860px) 50vw, 320px"
                alt={photo.alt}
                loading="lazy"
                decoding="async"
              />
              <span className={styles.photoCaption}>{photo.caption}</span>
            </button>
          </Reveal>
        ))}
      </div>
    </>
  );
}
