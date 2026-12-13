import { ImageAsset, type ImageAssetInit, type ImageCategory } from "../models/ImageAsset";

export class ImageLibrary {
  private readonly assets: Map<string, ImageAsset>;

  constructor(entries: ImageAssetInit[]) {
    this.assets = new Map(entries.map((entry) => [entry.id, new ImageAsset(entry)]));
  }

  get(id: string): ImageAsset {
    const asset = this.assets.get(id);
    if (!asset) {
      throw new Error(`Unknown image asset: ${id}`);
    }
    return asset;
  }

  many(ids: string[]): ImageAsset[] {
    return ids.map((id) => this.get(id));
  }

  byCategory(category: ImageCategory): ImageAsset[] {
    return [...this.assets.values()].filter((asset) => asset.category === category);
  }
}
