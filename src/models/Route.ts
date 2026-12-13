import type { ImageAsset } from "./ImageAsset";

export const ROUTE_PATHS = ["/", "/about", "/work", "/gallery", "/recognition", "/journey", "/contact"] as const;

export type RoutePath = (typeof ROUTE_PATHS)[number];

export interface NavItem {
  path: RoutePath;
  label: string;
  title: string;
}

export interface ExploreCard {
  path: RoutePath;
  label: string;
  title: string;
  text: string;
  image: ImageAsset;
}
