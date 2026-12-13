import type { ExploreCard } from "../../models/Route";
import { HashRouter } from "../../services/HashRouter";
import { Icon } from "../ui/Icon";
import { Reveal } from "../ui/Reveal";
import styles from "./HomeExplore.module.css";

interface HomeExploreProps {
  cards: ExploreCard[];
}

export function HomeExplore({ cards }: HomeExploreProps) {
  return (
    <section id="explore" className={styles.explore}>
      <div className="container">
        <header className={styles.head}>
          <Reveal>
            <h2 className={styles.title}>
              Step inside <em>my portfolio.</em>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className={styles.text}>
              Each part of my work has its own page. Start anywhere: my story, the Thunder Hill visioning project, the
              drawings, or the honors along the way.
            </p>
          </Reveal>
        </header>
        <div className={styles.grid}>
          {cards.map((card, index) => (
            <Reveal key={card.path} delay={index * 100} className={styles.cardWrap}>
              <a className={styles.card} href={HashRouter.href(card.path)}>
                <img
                  className={styles.image}
                  src={card.image.src}
                  srcSet={card.image.srcSet}
                  sizes="(max-width: 600px) 100vw, (max-width: 1080px) 50vw, 320px"
                  alt={card.image.alt}
                  style={{ objectPosition: card.image.focus }}
                  loading="lazy"
                  decoding="async"
                />
                <span className={styles.shade} aria-hidden="true" />
                <span className={styles.body}>
                  <span className={styles.label}>{card.label}</span>
                  <span className={styles.cardTitle}>{card.title}</span>
                  <span className={styles.cardText}>{card.text}</span>
                </span>
                <span className={styles.arrow} aria-hidden="true">
                  <Icon name="arrow-up-right" size={18} />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
