import { useEffect, useRef, type RefObject } from "react";

type ProgressMode = "through" | "anchor";

interface ElementProgressOptions {
  property?: string;
  mode?: ProgressMode;
  anchor?: number;
}

export function useElementProgress<T extends HTMLElement>(options: ElementProgressOptions = {}): RefObject<T | null> {
  const { property = "--progress", mode = "through", anchor = 0.6 } = options;
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const viewport = window.innerHeight;
      const raw =
        mode === "through"
          ? (viewport - rect.top) / (rect.height + viewport)
          : (viewport * anchor - rect.top) / Math.max(rect.height, 1);
      const value = Math.min(1, Math.max(0, raw));
      node.style.setProperty(property, value.toFixed(4));
    };

    const schedule = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, [property, mode, anchor]);

  return ref;
}
