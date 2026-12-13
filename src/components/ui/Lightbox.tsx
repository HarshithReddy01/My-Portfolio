import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { createPortal } from "react-dom";
import type { ImageAsset } from "../../models/ImageAsset";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";
import { Formatter } from "../../utils/Formatter";
import { cx } from "../../utils/cx";
import { Icon } from "./Icon";
import styles from "./Lightbox.module.css";

interface LightboxProps {
  images: ImageAsset[];
  index: number;
  closing: boolean;
  onClose: () => void;
  onStep: (delta: number) => void;
  onSelect: (index: number) => void;
}

interface ZoomState {
  width: number;
  focusX: number;
  focusY: number;
}

interface DragState {
  pointerId: number;
  x: number;
  y: number;
  left: number;
  top: number;
  moved: boolean;
}

const FOCUSABLE = 'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';
const ZOOMABLE_WIDTH = 1200;
const DRAG_THRESHOLD = 5;

const unit = (value: number) => Math.min(1, Math.max(0, value));

export function Lightbox({ images, index, closing, onClose, onStep, onSelect }: LightboxProps) {
  const image = images[index];
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const drag = useRef<DragState | null>(null);
  const suppressClick = useRef(false);
  const [zoom, setZoom] = useState<ZoomState | null>(null);
  const [dragging, setDragging] = useState(false);
  const zoomed = zoom !== null;
  const canZoom = image.width >= ZOOMABLE_WIDTH;

  useLockBodyScroll(true);

  const step = useCallback(
    (delta: number) => {
      setZoom(null);
      onStep(delta);
    },
    [onStep],
  );

  const select = (position: number) => {
    setZoom(null);
    onSelect(position);
  };

  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus({ preventScroll: true });
    return () => previous?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      const horizontal = event.key === "ArrowRight" || event.key === "ArrowLeft";
      if (horizontal && event.target === frameRef.current) {
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
        return;
      }
      if (event.key === "Tab" && dialogRef.current) {
        const nodes = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
          (node) => node.offsetParent !== null,
        );
        if (nodes.length === 0) {
          return;
        }
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, step]);

  useEffect(() => {
    const strip = stripRef.current;
    const active = strip?.querySelector<HTMLElement>(`[data-index="${index}"]`);
    if (strip && active) {
      const left = active.offsetLeft - strip.clientWidth / 2 + active.clientWidth / 2;
      strip.scrollTo({ left, behavior: "smooth" });
    }
  }, [index]);

  useEffect(() => {
    [index + 1, index - 1].forEach((position) => {
      const neighbor = images[(position + images.length) % images.length];
      if (neighbor) {
        const preload = new Image();
        preload.src = neighbor.src;
      }
    });
  }, [index, images]);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) {
      return;
    }
    const picture = frame.querySelector("img");
    if (!zoom || !picture) {
      frame.scrollLeft = 0;
      frame.scrollTop = 0;
      return;
    }
    frame.scrollLeft = picture.offsetLeft + picture.offsetWidth * zoom.focusX - frame.clientWidth / 2;
    frame.scrollTop = picture.offsetTop + picture.offsetHeight * zoom.focusY - frame.clientHeight / 2;
  }, [zoom]);

  const zoomIn = (focusX: number, focusY: number) => {
    const frame = frameRef.current;
    const picture = frame?.querySelector("img");
    if (!frame || !picture || !picture.complete || picture.naturalWidth === 0 || picture.offsetWidth === 0) {
      return;
    }
    const detail = image.width / picture.offsetWidth;
    const fill = (frame.clientHeight * 0.9) / picture.offsetHeight;
    const factor = Math.max(2, Math.min(detail, Math.max(3, fill)));
    setZoom({ width: Math.round(picture.offsetWidth * factor), focusX: unit(focusX), focusY: unit(focusY) });
  };

  const toggleZoom = () => {
    if (zoomed) {
      setZoom(null);
    } else {
      zoomIn(0.5, 0.5);
    }
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state || state.pointerId !== event.pointerId) {
      return;
    }
    drag.current = null;
    if (state.moved) {
      suppressClick.current = true;
      setDragging(false);
    }
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    suppressClick.current = false;
    drag.current = null;
    pointerStart.current = { x: event.clientX, y: event.clientY };
    const frame = frameRef.current;
    if (zoomed && frame && event.pointerType === "mouse" && event.button === 0) {
      drag.current = {
        pointerId: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        left: frame.scrollLeft,
        top: frame.scrollTop,
        moved: false,
      };
    }
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    const frame = frameRef.current;
    if (!state || !frame || state.pointerId !== event.pointerId) {
      return;
    }
    if ((event.buttons & 1) === 0) {
      endDrag(event);
      return;
    }
    const dx = event.clientX - state.x;
    const dy = event.clientY - state.y;
    if (!state.moved) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD) {
        return;
      }
      state.moved = true;
      frame.setPointerCapture(event.pointerId);
      setDragging(true);
    }
    frame.scrollLeft = state.left - dx;
    frame.scrollTop = state.top - dy;
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    endDrag(event);
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start || zoomed) {
      return;
    }
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.2 && images.length > 1) {
      suppressClick.current = true;
      step(dx < 0 ? 1 : -1);
    }
  };

  const onPointerCancel = (event: ReactPointerEvent<HTMLDivElement>) => {
    endDrag(event);
    pointerStart.current = null;
  };

  const onFrameClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    const picture = event.currentTarget.querySelector("img");
    const onPicture = picture !== null && event.target === picture;
    if (!zoomed && !onPicture) {
      onClose();
      return;
    }
    if (!canZoom || !picture) {
      return;
    }
    if (zoomed) {
      setZoom(null);
      return;
    }
    const rect = picture.getBoundingClientRect();
    zoomIn((event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
  };

  return createPortal(
    <div ref={dialogRef} className={cx(styles.overlay, closing && styles.closing)} role="dialog" aria-modal="true" aria-label="Image viewer">
      <div className={styles.backdrop} onClick={onClose} />
      <div className={styles.top}>
        <span className={styles.counter} aria-live="polite">
          {Formatter.pad(index + 1)}
          <i>/</i>
          {Formatter.pad(images.length)}
        </span>
        <span className={styles.category}>{image.categoryLabel}</span>
        <div className={styles.tools}>
          {canZoom && (
            <button
              type="button"
              className={styles.iconButton}
              onClick={toggleZoom}
              aria-label={zoomed ? "Zoom out" : "Zoom in"}
              aria-pressed={zoomed}
            >
              <Icon name={zoomed ? "zoom-out" : "zoom-in"} />
            </button>
          )}
          <button ref={closeRef} type="button" className={styles.iconButton} onClick={onClose} aria-label="Close image viewer">
            <Icon name="close" />
          </button>
        </div>
      </div>
      <figure className={styles.stage}>
        <div
          ref={frameRef}
          className={cx(styles.frame, canZoom && styles.zoomable, zoomed && styles.zoomed, dragging && styles.dragging)}
          style={zoom ? ({ "--zoom-width": `${zoom.width}px` } as CSSProperties) : undefined}
          tabIndex={zoomed ? 0 : undefined}
          role={zoomed ? "group" : undefined}
          aria-label={zoomed ? "Zoomed image. Scroll or drag to look around." : undefined}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
          onClick={onFrameClick}
        >
          <StageImage key={image.id} image={image} />
        </div>
        <figcaption className={styles.caption}>{image.caption}</figcaption>
      </figure>
      {images.length > 1 && (
        <>
          <button type="button" className={cx(styles.nav, styles.prev)} onClick={() => step(-1)} aria-label="Previous image">
            <Icon name="chevron-left" size={22} />
          </button>
          <button type="button" className={cx(styles.nav, styles.next)} onClick={() => step(1)} aria-label="Next image">
            <Icon name="chevron-right" size={22} />
          </button>
          <div className={styles.strip} ref={stripRef}>
            {images.map((item, position) => (
              <button
                key={item.id}
                type="button"
                data-index={position}
                className={cx(styles.thumb, position === index && styles.current)}
                onClick={() => select(position)}
                aria-label={`Show image ${position + 1} of ${images.length}`}
                aria-current={position === index ? "true" : undefined}
              >
                <img src={item.thumb} alt="" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        </>
      )}
    </div>,
    document.body,
  );
}

interface StageImageProps {
  image: ImageAsset;
}

function StageImage({ image }: StageImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (ref.current?.complete) {
      setLoaded(true);
    }
  }, []);

  return (
    <>
      {!loaded && <span className={styles.spinner} aria-hidden="true" />}
      <img
        ref={ref}
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        className={cx(styles.image, loaded && styles.loaded)}
        onLoad={() => setLoaded(true)}
        draggable={false}
      />
    </>
  );
}
