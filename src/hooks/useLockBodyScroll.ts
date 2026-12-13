import { useEffect } from "react";
import { ScrollLock } from "../services/ScrollLock";

export function useLockBodyScroll(locked: boolean): void {
  useEffect(() => {
    if (!locked) {
      return;
    }
    ScrollLock.acquire();
    return () => ScrollLock.release();
  }, [locked]);
}
