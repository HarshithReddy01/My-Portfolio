export class AssetPath {
  private static readonly root: string = import.meta.env.BASE_URL;

  static image(file: string): string {
    return `${AssetPath.root}images/${file}`;
  }

  static file(path: string): string {
    return `${AssetPath.root}${path}`;
  }
}
