import { useMemo, useState, type CSSProperties } from "react";
import type { ImageAsset, ImageCategory } from "../../models/ImageAsset";
import { useLightbox } from "../../context/LightboxContext";
import { useInView } from "../../hooks/useInView";
import { cx } from "../../utils/cx";
import { Icon } from "../ui/Icon";
import { SectionHeading } from "../ui/SectionHeading";
import { TopoBackground } from "../ui/TopoBackground";
import styles from "./Gallery.module.css";

type Filter = "all" | Exclude<ImageCategory, "site" | "life">;

interface GalleryProps {
  images: ImageAsset[];
}

const FILTERS: Array<{ id: Filter; label: string }> = [
  { id: "all", label: "All work" },
  { id: "rustic", label: "Rustic Event Center" },
  { id: "sports", label: "Sports & Housing" },
  { id: "eco", label: "Ecological Tourism" },
  { id: "plans", label: "Master plans" },
  { id: "community", label: "Community" },
  { id: "art", label: "Art & studio" },
];

const INITIAL_COUNT = 12;

export function Gallery({ images }: GalleryProps) {
  const [view, setView] = useState<{ filter: Filter; expanded: boolean }>({ filter: "all", expanded: false });
  const { filter, expanded } = view;
  const lightbox = useLightbox();

  const counts = useMemo(() => {
    const result = new Map<Filter, number>([["all", images.length]]);
    images.forEach((image) => {
      if (image.category !== "site" && image.category !== "life") {
        result.set(image.category, (result.get(image.category) ?? 0) + 1);
      }
    });
    return result;
  }, [images]);

  const visible = useMemo(
    () => (filter === "all" ? images : images.filter((image) => image.category === filter)),
    [filter, images],
  );
  const shown = expanded ? visible : visible.slice(0, INITIAL_COUNT);
  const remaining = visible.length - shown.length;

  return (
    <section id="gallery" className={styles.gallery}>
      <TopoBackground tone="dark" seed={23} interactive={false} className={styles.topo} />
      <div className="container">
        <SectionHeading
          title="Drawn by hand,"
          accent="imagined together."
          lead="Hand-drawn perspectives, master plans, my own art and moments from the community meetings. Select any image to view it full screen, then use the arrow keys or swipe to browse."
          tone="dark"
          align="split"
        />
        <div className={styles.filters} role="toolbar" aria-label="Filter gallery">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={cx(styles.filter, filter === item.id && styles.filterActive)}
              aria-pressed={filter === item.id}
              onClick={() => setView({ filter: item.id, expanded: false })}
            >
              {item.label}
              <span className={styles.count}>{counts.get(item.id) ?? 0}</span>
            </button>
          ))}
        </div>
        <div key={filter} className={cx(styles.masonry, remaining > 0 && styles.collapsed)}>
          {shown.map((image, index) => (
            <GalleryTile key={image.id} image={image} index={index} onOpen={() => lightbox.open(visible, index)} />
          ))}
        </div>
        {remaining > 0 && (
          <div className={styles.more}>
            <button type="button" className={styles.moreButton} onClick={() => setView({ filter, expanded: true })}>
              Show all {visible.length} images
              <span className={styles.moreCount}>+{remaining}</span>
              <Icon name="arrow-down" size={16} />
            </button>
          </div>
        )}
        <p className={styles.note}>
          Thunder Hill drawings, plans and photographs by the SDSU School of Design team, with the Prairie Band Potawatomi
          Nation and Tribal TAB.
        </p>
      </div>
    </section>
  );
}

interface GalleryTileProps {
  image: ImageAsset;
  index: number;
  onOpen: () => void;
}

function GalleryTile({ image, index, onOpen }: GalleryTileProps) {
  const [ref, visible] = useInView<HTMLButtonElement>({ threshold: 0.12 });

  return (
    <button
      ref={ref}
      type="button"
      className={cx(styles.tile, visible && styles.tileVisible)}
      style={{ "--delay": `${(index % 3) * 90}ms`, aspectRatio: `${image.width} / ${image.height}` } as CSSProperties}
      onClick={onOpen}
      aria-label={`Open image: ${image.caption}`}
    >
      <img
        src={image.thumb}
        srcSet={image.srcSet}
        sizes="(max-width: 380px) 100vw, (max-width: 1000px) 50vw, 420px"
        alt={image.alt}
        loading="lazy"
        decoding="async"
        width={image.width}
        height={image.height}
      />
      <span className={styles.overlay}>
        <span className={styles.tileCategory}>{image.categoryLabel}</span>
        <span className={styles.tileCaption}>{image.caption}</span>
      </span>
      <span className={styles.zoom} aria-hidden="true">
        <Icon name="expand" size={16} />
      </span>
    </button>
  );
}
