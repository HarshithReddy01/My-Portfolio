import type { ImageAsset } from "../../models/ImageAsset";
import { useElementProgress } from "../../hooks/useElementProgress";
import { useLightbox } from "../../context/LightboxContext";
import { Icon } from "../ui/Icon";
import styles from "./Panorama.module.css";

interface PanoramaProps {
  image: ImageAsset;
}

export function Panorama({ image }: PanoramaProps) {
  const ref = useElementProgress<HTMLElement>();
  const lightbox = useLightbox();

  return (
    <figure ref={ref} className={styles.panorama}>
      <button type="button" className={styles.frame} onClick={() => lightbox.open([image], 0)} aria-label="Open the site panorama full screen">
        <img className={styles.image} src={image.src} alt={image.alt} loading="lazy" decoding="async" />
        <span className={styles.tag}>
          <Icon name="map-pin" size={15} />
          Old Thunder Hill Speedway site
        </span>
      </button>
      <figcaption className={`container ${styles.caption}`}>
        <span>{image.caption}</span>
        <span className={styles.hint}>Site photographs · visioning boards</span>
      </figcaption>
    </figure>
  );
}
