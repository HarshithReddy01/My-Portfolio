import { useEffect, useLayoutEffect, useRef, type MouseEvent } from "react";
import { About } from "./components/about/About";
import { Contact } from "./components/contact/Contact";
import { Gallery } from "./components/gallery/Gallery";
import { Hero } from "./components/hero/Hero";
import { HomeExplore } from "./components/home/HomeExplore";
import { Journey } from "./components/journey/Journey";
import { BackToTop } from "./components/layout/BackToTop";
import { Navbar } from "./components/layout/Navbar";
import { Recognition } from "./components/recognition/Recognition";
import { Marquee } from "./components/ui/Marquee";
import { Work } from "./components/work/Work";
import { LightboxProvider } from "./context/LightboxContext";
import { PortfolioRepository } from "./data/PortfolioRepository";
import { useRoute } from "./hooks/useRoute";
import type { RoutePath } from "./models/Route";
import { ScrollController } from "./services/ScrollController";
import { cx } from "./utils/cx";

export function App() {
  const portfolio = PortfolioRepository.instance;
  const route = useRoute();
  const mainRef = useRef<HTMLElement>(null);
  const firstRender = useRef(true);

  useLayoutEffect(() => {
    ScrollController.resetToTop();
  }, [route]);

  useEffect(() => {
    document.title = portfolio.pageTitle(route);
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    mainRef.current?.focus({ preventScroll: true });
  }, [route, portfolio]);

  const skipToContent = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    mainRef.current?.focus();
  };

  return (
    <LightboxProvider>
      <a className="skip-link" href="#main" onClick={skipToContent}>
        Skip to content
      </a>
      <Navbar items={portfolio.navigation} active={route} location={portfolio.profile.campusLabel} />
      <main
        key={route}
        id="main"
        ref={mainRef}
        tabIndex={-1}
        className={cx("page", route === "/" && "page-home")}
      >
        <PageView route={route} portfolio={portfolio} />
      </main>
      <BackToTop />
    </LightboxProvider>
  );
}

interface PageViewProps {
  route: RoutePath;
  portfolio: PortfolioRepository;
}

function PageView({ route, portfolio }: PageViewProps) {
  switch (route) {
    case "/about":
      return <About profile={portfolio.profile} stats={portfolio.stats} snapshots={portfolio.snapshots} />;
    case "/work":
      return <Work project={portfolio.project} />;
    case "/gallery":
      return <Gallery images={portfolio.galleryImages} />;
    case "/recognition":
      return <Recognition record={portfolio.deansList} honors={portfolio.honors} />;
    case "/journey":
      return <Journey milestones={portfolio.milestones} toolkit={portfolio.toolkit} />;
    case "/contact":
      return <Contact profile={portfolio.profile} />;
    default:
      return (
        <>
          <Hero profile={portfolio.profile} slides={portfolio.heroSlides} />
          <Marquee items={portfolio.focusAreas} label="Focus areas" />
          <HomeExplore cards={portfolio.exploreCards} />
        </>
      );
  }
}
