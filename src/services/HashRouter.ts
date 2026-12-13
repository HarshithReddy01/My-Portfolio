import { ROUTE_PATHS, type RoutePath } from "../models/Route";

export class HashRouter {
  private static current: HashRouter | null = null;

  private readonly listeners = new Set<() => void>();
  private readonly paths: ReadonlySet<string>;
  private path: RoutePath;

  private constructor(paths: readonly RoutePath[]) {
    this.paths = new Set<string>(paths);
    this.path = this.resolve(window.location.hash) ?? "/";
    window.addEventListener("hashchange", this.handleHashChange);
  }

  static get instance(): HashRouter {
    if (!HashRouter.current) {
      HashRouter.current = new HashRouter(ROUTE_PATHS);
    }
    return HashRouter.current;
  }

  static href(path: RoutePath): string {
    return `#${path}`;
  }

  readonly subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  readonly getSnapshot = (): RoutePath => this.path;

  navigate(path: RoutePath): void {
    if (window.location.hash !== HashRouter.href(path)) {
      window.location.hash = path;
    }
  }

  private readonly handleHashChange = (): void => {
    const next = this.resolve(window.location.hash);
    if (next && next !== this.path) {
      this.path = next;
      this.listeners.forEach((listener) => listener());
    }
  };

  private resolve(hash: string): RoutePath | null {
    if (hash === "" || hash === "#" || hash === "#/") {
      return "/";
    }
    if (!hash.startsWith("#/")) {
      return null;
    }
    const candidate = hash.slice(1).split("?")[0].replace(/\/+$/, "");
    return this.paths.has(candidate) ? (candidate as RoutePath) : "/";
  }
}
