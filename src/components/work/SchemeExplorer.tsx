import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { Scheme, SchemeId } from "../../models/Project";
import { useLightbox } from "../../context/LightboxContext";
import { cx } from "../../utils/cx";
import { Icon } from "../ui/Icon";
import { Reveal } from "../ui/Reveal";
import { PlanMap } from "./PlanMap";
import styles from "./SchemeExplorer.module.css";

interface SchemeExplorerProps {
  schemes: Scheme[];
}

export function SchemeExplorer({ schemes }: SchemeExplorerProps) {
  const [activeId, setActiveId] = useState<SchemeId>(schemes[0].id);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lightbox = useLightbox();
  const activeIndex = Math.max(
    0,
    schemes.findIndex((scheme) => scheme.id === activeId),
  );
  const active = schemes[activeIndex];

  const measure = useCallback(() => {
    const tab = tabRefs.current[activeIndex];
    if (tab) {
      setIndicator({ left: tab.offsetLeft, width: tab.offsetWidth });
    }
  }, [activeIndex]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => undefined);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const select = (index: number, focus = false) => {
    const scheme = schemes[(index + schemes.length) % schemes.length];
    setActiveId(scheme.id);
    if (focus) {
      tabRefs.current[(index + schemes.length) % schemes.length]?.focus();
    }
    tabRefs.current[(index + schemes.length) % schemes.length]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      select(activeIndex + 1, true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      select(activeIndex - 1, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      select(0, true);
    } else if (event.key === "End") {
      event.preventDefault();
      select(schemes.length - 1, true);
    }
  };

  const openImage = (imageId: string) => {
    const index = active.indexOf(imageId);
    lightbox.open(active.gallery, index >= 0 ? index : 0);
  };

  return (
    <div className={styles.explorer} style={{ "--scheme-color": active.color } as CSSProperties}>
      <header className={styles.head}>
        <Reveal>
          <span className={styles.kicker}>Visioning schemes</span>
          <h3 className={styles.title}>
            Three futures for <em>one site</em>
          </h3>
        </Reveal>
        <Reveal delay={100}>
          <p className={styles.text}>
            Visual ideas meant to promote conversation about what Thunder Hill Speedway can become. Explore each master plan
            and select a numbered marker to open its hand-drawn perspective.
          </p>
        </Reveal>
      </header>

      <div className={styles.tabs} role="tablist" aria-label="Visioning schemes" onKeyDown={onKeyDown}>
        {schemes.map((scheme, index) => (
          <button
            key={scheme.id}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`scheme-tab-${scheme.id}`}
            aria-selected={scheme.id === activeId}
            aria-controls={`scheme-panel-${scheme.id}`}
            tabIndex={scheme.id === activeId ? 0 : -1}
            className={cx(styles.tab, scheme.id === activeId && styles.tabActive)}
            onClick={() => select(index)}
          >
            <span>{scheme.title}</span>
          </button>
        ))}
        <span
          className={styles.indicator}
          aria-hidden="true"
          style={{ transform: `translateX(${indicator.left}px)`, width: `${indicator.width}px` }}
        />
      </div>

      <div
        key={active.id}
        role="tabpanel"
        id={`scheme-panel-${active.id}`}
        aria-labelledby={`scheme-tab-${active.id}`}
        className={styles.panel}
      >
        <PlanMap scheme={active} onOpenImage={openImage} onOpenPlan={() => lightbox.open(active.gallery, 0)} />
        <div className={styles.info}>
          <p className={styles.tagline}>{active.tagline}</p>
          <h4 className={styles.schemeName}>{active.title}</h4>
          <p className={styles.summary}>{active.summary}</p>
          <ul className={styles.features}>
            {active.features.map((feature) => (
              <li key={feature} className={styles.feature}>
                <Icon name="leaf" size={18} />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.views}>
          <div className={styles.viewsHead}>
            <h5 className={styles.viewsTitle}>Perspectives</h5>
            <span className={styles.viewsCount}>{active.views.length} hand-drawn views · scroll →</span>
          </div>
          <div className={styles.viewsTrack}>
            {active.views.map((view, index) => (
              <button
                key={view.id}
                type="button"
                className={styles.view}
                onClick={() => lightbox.open(active.gallery, index + 1)}
                style={{ "--i": index } as CSSProperties}
              >
                <span className={styles.viewImage}>
                  <img
                    src={view.thumb}
                    srcSet={view.srcSet}
                    sizes="(max-width: 960px) 72vw, 310px"
                    alt={view.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className={styles.viewZoom} aria-hidden="true">
                    <Icon name="expand" size={16} />
                  </span>
                </span>
                <span className={styles.viewCaption}>{view.caption}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
