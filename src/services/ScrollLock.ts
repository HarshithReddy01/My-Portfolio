export class ScrollLock {
  private static holders = 0;
  private static previousOverflow = "";
  private static previousPadding = "";

  static acquire(): void {
    if (ScrollLock.holders === 0) {
      const root = document.documentElement;
      const scrollbar = window.innerWidth - root.clientWidth;
      ScrollLock.previousOverflow = root.style.overflow;
      ScrollLock.previousPadding = root.style.paddingRight;
      root.style.overflow = "hidden";
      if (scrollbar > 0) {
        root.style.paddingRight = `${scrollbar}px`;
      }
    }
    ScrollLock.holders += 1;
  }

  static release(): void {
    ScrollLock.holders = Math.max(0, ScrollLock.holders - 1);
    if (ScrollLock.holders === 0) {
      const root = document.documentElement;
      root.style.overflow = ScrollLock.previousOverflow;
      root.style.paddingRight = ScrollLock.previousPadding;
    }
  }
}
