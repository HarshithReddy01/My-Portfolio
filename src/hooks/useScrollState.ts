import { useEffect, useState } from "react";

interface ScrollState {
  scrolled: boolean;
  hidden: boolean;
  pastFold: boolean;
}

export function useScrollState(threshold = 24, hideAfter = 520): ScrollState {
  const [state, setState] = useState<ScrollState>({ scrolled: false, hidden: false, pastFold: false });

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - last;
      setState((previous) => {
        const scrolled = y > threshold;
        const pastFold = y > window.innerHeight * 0.9;
        let hidden = previous.hidden;
        if (y < hideAfter) {
          hidden = false;
        } else if (delta > 8) {
          hidden = true;
        } else if (delta < -8) {
          hidden = false;
        }
        if (previous.scrolled === scrolled && previous.hidden === hidden && previous.pastFold === pastFold) {
          return previous;
        }
        return { scrolled, hidden, pastFold };
      });
      if (Math.abs(delta) > 8 || y < hideAfter) {
        last = y;
      }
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
  }, [threshold, hideAfter]);

  return state;
}
