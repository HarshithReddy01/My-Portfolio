import type { CSSProperties } from "react";
import type { DeansListRecord, Honor } from "../../models/Recognition";
import { useLightbox } from "../../context/LightboxContext";
import { useCountUp } from "../../hooks/useCountUp";
import { useInView } from "../../hooks/useInView";
import { cx } from "../../utils/cx";
import { Icon } from "../ui/Icon";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import styles from "./Recognition.module.css";

interface RecognitionProps {
  record: DeansListRecord;
  honors: Honor[];
}

export function Recognition({ record, honors }: RecognitionProps) {
  const featured = honors.filter((honor) => honor.featured);
  const others = honors.filter((honor) => !honor.featured);

  return (
    <section id="recognition" className={styles.recognition}>
      <div className="container">
        <SectionHeading
          title="Consistent excellence,"
          accent="from Belle Fourche to Brookings."
          lead="Academic and art honors at South Dakota State University, plus earlier recognition in high school and FFA competition. Each one links to its public source where one exists."
          align="split"
        />
        <DeansListStreak record={record} />
        {featured.map((honor) => (
          <Reveal key={honor.key}>
            <FeaturedHonor honor={honor} />
          </Reveal>
        ))}
        <div className={styles.honors}>
          {others.map((honor, index) => (
            <Reveal key={honor.key} delay={index * 110} className={styles.honorWrap}>
              <HonorCard honor={honor} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function DeansListStreak({ record }: { record: DeansListRecord }) {
  const [ref, visible] = useInView<HTMLDivElement>({ threshold: 0.35 });
  const count = useCountUp(record.count, visible, 1400);

  return (
    <div ref={ref} className={cx(styles.streak, visible && styles.visible)}>
      <div className={styles.summary}>
        <span className={styles.count} aria-hidden="true">
          {Math.round(count)}
        </span>
        <div>
          <h3 className={styles.summaryTitle}>
            <span className="visually-hidden">{record.count} </span>
            consecutive Dean's List semesters
          </h3>
          <p className={styles.summaryMeta}>
            {record.institution} · {record.span}
          </p>
          <p className={styles.criteria}>{record.criteria}</p>
        </div>
      </div>
      <ol className={styles.track}>
        {record.semesters.map((semester, index) => (
          <li key={semester.label} className={styles.node} style={{ "--i": index } as CSSProperties}>
            <span className={styles.check} aria-hidden="true">
              <Icon name="check" size={20} strokeWidth={2.2} />
            </span>
            <span className={styles.term}>{semester.label}</span>
            {semester.isDistinguished ? (
              <span className={styles.badge}>
                <Icon name="star" size={12} />
                {semester.note}
              </span>
            ) : (
              <span className={styles.badgeMuted}>Dean's List</span>
            )}
            <a className={styles.source} href={semester.source.href} target="_blank" rel="noreferrer">
              Source
              <Icon name="arrow-up-right" size={13} />
              <span className="visually-hidden">: SDSU {semester.source.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

function FeaturedHonor({ honor }: { honor: Honor }) {
  const lightbox = useLightbox();
  const image = honor.image;

  return (
    <article className={cx(styles.feature, !image && styles.featureNoImage)}>
      {image && (
        <button type="button" className={styles.featureImage} onClick={() => lightbox.open([image], 0)} aria-label={`Open photo: ${image.title}`}>
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes="(max-width: 1040px) 100vw, 580px"
            alt={image.alt}
            style={{ objectPosition: image.focus }}
            loading="lazy"
            decoding="async"
          />
          <span className={styles.featureZoom} aria-hidden="true">
            <Icon name="expand" size={16} />
          </span>
        </button>
      )}
      <div className={styles.featureBody}>
        <div className={styles.honorTop}>
          <span className={styles.honorIcon}>
            <Icon name={honor.icon} size={24} />
          </span>
          <span className={styles.honorDate}>{honor.date}</span>
        </div>
        <p className={styles.featureKicker}>{honor.result}</p>
        <h3 className={styles.featureTitle}>{honor.title}</h3>
        <p className={styles.honorEvent}>
          {honor.event} · {honor.organization} · {honor.location}
        </p>
        <p className={styles.featureText}>{honor.description}</p>
        <HonorSources honor={honor} />
      </div>
    </article>
  );
}

function HonorCard({ honor }: { honor: Honor }) {
  return (
    <article className={styles.honor}>
      <div className={styles.honorTop}>
        <span className={styles.honorIcon}>
          <Icon name={honor.icon} size={24} />
        </span>
        <span className={styles.honorDate}>{honor.date}</span>
      </div>
      <p className={styles.honorResult}>{honor.result}</p>
      <div>
        <h3 className={styles.honorTitle}>{honor.title}</h3>
        <p className={styles.honorEvent}>
          {honor.event} · {honor.location}
        </p>
      </div>
      <p className={styles.honorText}>{honor.description}</p>
      <HonorSources honor={honor} />
    </article>
  );
}

function HonorSources({ honor }: { honor: Honor }) {
  if (honor.sources.length === 0 && !honor.note) {
    return null;
  }

  return (
    <div className={styles.honorSources}>
      {honor.sources.map((source) => (
        <a key={source.href} className={styles.source} href={source.href} target="_blank" rel="noreferrer">
          {source.label}
          <Icon name="arrow-up-right" size={13} />
        </a>
      ))}
      {honor.note && <span className={styles.note}>{honor.note}</span>}
    </div>
  );
}
