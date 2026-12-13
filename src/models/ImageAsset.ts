import { AssetPath } from "../services/AssetPath";

export type ImageCategory = "rustic" | "sports" | "eco" | "plans" | "community" | "site" | "art" | "life";

export interface ImageAssetInit {
  id: string;
  file: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  category: ImageCategory;
  title?: string;
  focus?: string;
  thumbMax?: number;
}

export class ImageAsset {
  readonly id: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
  readonly caption: string;
  readonly category: ImageCategory;
  readonly title: string;
  readonly focus: string;
  readonly thumbMax: number;
  private readonly file: string;

  constructor(init: ImageAssetInit) {
    this.id = init.id;
    this.file = init.file;
    this.width = init.width;
    this.height = init.height;
    this.alt = init.alt;
    this.caption = init.caption;
    this.category = init.category;
    this.title = init.title ?? "";
    this.focus = init.focus ?? "50% 50%";
    this.thumbMax = init.thumbMax ?? 960;
  }

  get src(): string {
    return AssetPath.image(`${this.file}.webp`);
  }

  get thumb(): string {
    return AssetPath.image(`${this.file}-thumb.webp`);
  }

  get thumbWidth(): number {
    const scale = Math.min(1, this.thumbMax / Math.max(this.width, this.height));
    return Math.round(this.width * scale);
  }

  get srcSet(): string {
    const thumbWidth = this.thumbWidth;
    if (thumbWidth >= this.width) {
      return `${this.src} ${this.width}w`;
    }
    return `${this.thumb} ${thumbWidth}w, ${this.src} ${this.width}w`;
  }

  get aspectRatio(): number {
    return this.width / this.height;
  }

  get isPortrait(): boolean {
    return this.height > this.width * 1.15;
  }

  get categoryLabel(): string {
    return ImageAsset.labels[this.category];
  }

  private static readonly labels: Record<ImageCategory, string> = {
    rustic: "Rustic Event Center",
    sports: "Sports & Housing",
    eco: "Ecological Tourism",
    plans: "Master Plan",
    community: "Community Engagement",
    site: "Site",
    art: "Art & Studio",
    life: "Beyond the Studio",
  };
}
