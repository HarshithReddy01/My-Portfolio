import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { ImageAsset } from "../models/ImageAsset";
import { Lightbox } from "../components/ui/Lightbox";

interface LightboxApi {
  open: (images: ImageAsset[], index?: number) => void;
}

interface LightboxState {
  images: ImageAsset[];
  index: number;
  closing: boolean;
}

const LightboxContext = createContext<LightboxApi | null>(null);

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LightboxState | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    const reset = () => {
      window.clearTimeout(timer.current);
      setState(null);
    };
    window.addEventListener("hashchange", reset);
    return () => window.removeEventListener("hashchange", reset);
  }, []);

  const open = useCallback((images: ImageAsset[], index = 0) => {
    if (images.length === 0) {
      return;
    }
    window.clearTimeout(timer.current);
    setState({ images, index: Math.min(Math.max(index, 0), images.length - 1), closing: false });
  }, []);

  const close = useCallback(() => {
    setState((current) => (current ? { ...current, closing: true } : current));
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState(null), 280);
  }, []);

  const step = useCallback((delta: number) => {
    setState((current) => {
      if (!current) {
        return current;
      }
      const count = current.images.length;
      return { ...current, index: (current.index + delta + count) % count };
    });
  }, []);

  const select = useCallback((index: number) => {
    setState((current) => (current ? { ...current, index } : current));
  }, []);

  const api = useMemo(() => ({ open }), [open]);

  return (
    <LightboxContext.Provider value={api}>
      {children}
      {state && (
        <Lightbox
          images={state.images}
          index={state.index}
          closing={state.closing}
          onClose={close}
          onStep={step}
          onSelect={select}
        />
      )}
    </LightboxContext.Provider>
  );
}

export function useLightbox(): LightboxApi {
  const api = useContext(LightboxContext);
  if (!api) {
    throw new Error("useLightbox must be used within a LightboxProvider");
  }
  return api;
}
