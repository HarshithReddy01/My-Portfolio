import { useSyncExternalStore } from "react";
import type { RoutePath } from "../models/Route";
import { HashRouter } from "../services/HashRouter";

export function useRoute(): RoutePath {
  const router = HashRouter.instance;
  return useSyncExternalStore(router.subscribe, router.getSnapshot, router.getSnapshot);
}
