import { useEffect, useState, type CSSProperties } from "react";
import type { NavItem, RoutePath } from "../../models/Route";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import { useScrollState } from "../../hooks/useScrollState";
import { HashRouter } from "../../services/HashRouter";
import { ScrollController } from "../../services/ScrollController";
import { cx } from "../../utils/cx";
import styles from "./Navbar.module.css";

interface NavbarProps {
  items: NavItem[];
  active: RoutePath;
  location: string;
}

export function Navbar({ items, active, location }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const { scrolled, hidden } = useScrollState();
  const progressRef = useScrollProgress<HTMLDivElement>();

  useLockBodyScroll(open);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth > 900) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const select = (path: RoutePath) => {
    setOpen(false);
    if (path === active) {
      ScrollController.scrollToTop();
    }
  };

  return (
    <>
      <div ref={progressRef} className={cx(styles.progress, scrolled && styles.progressVisible)} aria-hidden="true" />
      <header className={cx(styles.header, scrolled && styles.scrolled, hidden && !open && styles.hidden, open && styles.open)}>
        <div className={cx("container", styles.inner)}>
          <nav className={styles.pill} aria-label="Primary">
            {items.map((item) => (
              <a
                key={item.path}
                href={HashRouter.href(item.path)}
                className={cx(styles.link, item.path === active && styles.active, item.path === "/contact" && styles.contact)}
                aria-current={item.path === active ? "page" : undefined}
                onClick={() => select(item.path)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            className={styles.burger}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
      <div id="mobile-menu" className={cx(styles.drawer, open && styles.drawerOpen)} aria-hidden={!open} inert={!open}>
        <nav className={styles.drawerLinks} aria-label="Mobile">
          {items.map((item, index) => (
            <a
              key={item.path}
              href={HashRouter.href(item.path)}
              className={cx(styles.drawerLink, item.path === active && styles.drawerActive)}
              style={{ "--i": index } as CSSProperties}
              aria-current={item.path === active ? "page" : undefined}
              onClick={() => select(item.path)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className={styles.drawerFoot}>
          <span>{location}</span>
        </div>
      </div>
    </>
  );
}
