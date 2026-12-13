export class ScrollController {
  static prefersReducedMotion(): boolean {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  static scrollTo(id: string): void {
    const target = document.getElementById(id);
    if (!target) {
      return;
    }
    target.scrollIntoView({ behavior: ScrollController.prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  }

  static scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: ScrollController.prefersReducedMotion() ? "auto" : "smooth" });
  }

  static resetToTop(): void {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }
}
