import type { ImageAsset } from "../../models/ImageAsset";
import type { Milestone, ToolGroup } from "../../models/Milestone";
import { useLightbox } from "../../context/LightboxContext";
import { useElementProgress } from "../../hooks/useElementProgress";
import { cx } from "../../utils/cx";
import { Icon } from "../ui/Icon";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import styles from "./Journey.module.css";

interface JourneyProps {
  milestones: Milestone[];
  toolkit: ToolGroup[];
}

export function Journey({ milestones, toolkit }: JourneyProps) {
  const timelineRef = useElementProgress<HTMLOListElement>({ mode: "anchor", anchor: 0.62 });
  const lightbox = useLightbox();
  const photos = milestones.flatMap((milestone) => (milestone.photo ? [milestone.photo] : []));

  const openPhoto = (photo: ImageAsset) => {
    lightbox.open(photos, Math.max(0, photos.indexOf(photo)));
  };

  return (
    <section id="journey" className={styles.journey}>
      <div className="container">
        <SectionHeading
          title="Education"
          accent="& involvement."
          lead="My path from an FFA communications team in the Black Hills to an accredited landscape architecture studio in Brookings, with the clubs, conferences and community work along the way."
          align="split"
        />
        <ol ref={timelineRef} className={styles.timeline}>
          {milestones.map((milestone, index) => {
            const photo = milestone.photo;
            return (
              <li key={milestone.title} className={cx(styles.item, milestone.current && styles.current)}>
                <Reveal delay={60} className={styles.period}>
                  <span>{milestone.period}</span>
                  {milestone.current && <span className={styles.now}>Current</span>}
                </Reveal>
                <div className={styles.marker} aria-hidden="true">
                  <span />
                </div>
                <Reveal delay={120 + index * 40} variant="right">
                  <article className={cx(styles.card, photo && styles.cardWithPhoto)}>
                    <div className={styles.cardBody}>
                      <span className={styles.kind}>
                        <Icon name={milestone.icon} size={16} />
                        {milestone.kindLabel}
                      </span>
                      <h3 className={styles.cardTitle}>{milestone.title}</h3>
                      <p className={styles.org}>
                        {milestone.organization} · {milestone.location}
                      </p>
                      <p className={styles.summary}>{milestone.summary}</p>
                      {milestone.points.length > 0 && (
                        <ul className={styles.points}>
                          {milestone.points.map((point) => (
                            <li key={point} className={styles.point}>
                              {point}
                            </li>
                          ))}
                        </ul>
                      )}
                      <ul className={styles.tags} aria-label="Highlights">
                        {milestone.tags.map((tag) => (
                          <li key={tag} className={styles.tag}>
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {photo && (
                      <button
                        type="button"
                        className={styles.photo}
                        onClick={() => openPhoto(photo)}
                        aria-label={`Open photo: ${photo.title}`}
                      >
                        <img
                          src={photo.thumb}
                          srcSet={photo.srcSet}
                          sizes="(max-width: 640px) 100vw, 240px"
                          alt={photo.alt}
                          style={{ objectPosition: photo.focus }}
                          loading="lazy"
                          decoding="async"
                        />
                        <span className={styles.photoZoom} aria-hidden="true">
                          <Icon name="expand" size={15} />
                        </span>
                      </button>
                    )}
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <div className={styles.toolkit}>
          <header className={styles.toolkitHead}>
            <Reveal>
              <span className={styles.kicker}>Toolkit</span>
              <h3 className={styles.toolkitTitle}>
                Skills &amp; <em>studio tools</em>
              </h3>
            </Reveal>
            <Reveal delay={100}>
              <p className={styles.toolkitText}>
                Methods I practice in studio and community visioning, communication skills from competitive FFA events, and the
                software at the core of SDSU's landscape architecture curriculum.
              </p>
            </Reveal>
          </header>
          <div className={styles.groups}>
            {toolkit.map((group, index) => (
              <Reveal key={group.title} delay={index * 110} className={styles.groupWrap}>
                <article className={styles.group}>
                  <div className={styles.groupHead}>
                    <span className={styles.groupIcon}>
                      <Icon name={group.icon} size={22} />
                    </span>
                    <div>
                      <h4 className={styles.groupTitle}>{group.title}</h4>
                      <p className={styles.groupCaption}>{group.caption}</p>
                    </div>
                  </div>
                  <ul className={styles.items}>
                    {group.items.map((item) => (
                      <li key={item} className={styles.itemPill}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
