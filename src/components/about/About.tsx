import type { ImageAsset } from "../../models/ImageAsset";
import type { Profile } from "../../models/Profile";
import type { Stat } from "../../models/Stat";
import type { ContourPeak } from "../../services/ContourField";
import { cx } from "../../utils/cx";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { TopoBackground } from "../ui/TopoBackground";
import { Snapshots } from "./Snapshots";
import { StatTile } from "./StatTile";
import styles from "./About.module.css";

interface AboutProps {
  profile: Profile;
  stats: Stat[];
  snapshots: ImageAsset[];
}

const MEDALLION_PEAKS: ContourPeak[] = [
  { x: 720, y: 450, radius: 640, rings: 14, stretchX: 1.25, stretchY: 0.9 },
];

export function About({ profile, stats, snapshots }: AboutProps) {
  const facts = [
    { label: "Program", value: profile.degree },
    { label: "School", value: `${profile.department}, ${profile.schoolShort}` },
    { label: "College", value: profile.college },
    { label: "Campus", value: profile.campusLabel },
    { label: "Hometown", value: profile.hometownLabel },
    { label: "Enrolled", value: profile.enrolled },
  ];
  const portrait = profile.portrait;

  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <SectionHeading title="Rooted in the prairie," accent="drawn to people & place." />
            <div className={styles.bio}>
              {profile.bio.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={120 + index * 90}>
                  <p className={index === 0 ? styles.first : undefined}>{paragraph}</p>
                </Reveal>
              ))}
            </div>
            <div className={styles.stats}>
              {stats.map((stat, index) => (
                <StatTile key={stat.label} stat={stat} index={index} />
              ))}
            </div>
          </div>
          <Reveal variant="right" delay={150}>
            <aside className={styles.card} aria-label="Profile at a glance">
              <div className={cx(styles.medallion, portrait && styles.withPortrait)}>
                {portrait ? (
                  <>
                    <img className={styles.portrait} src={portrait} alt={`Portrait of ${profile.fullName}`} decoding="async" />
                    <span className={styles.portraitShade} aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <TopoBackground tone="dark" seed={5} peaks={MEDALLION_PEAKS} interactive={false} />
                    <span className={styles.ring} aria-hidden="true" />
                    <span className={styles.monogram} aria-hidden="true">
                      {profile.initials}
                    </span>
                  </>
                )}
                <span className={styles.medallionCaption}>
                  <strong>{profile.fullName}</strong>
                </span>
              </div>
              <dl className={styles.facts}>
                {facts.map((fact) => (
                  <div key={fact.label} className={styles.fact}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </div>
        <Snapshots images={snapshots} />
      </div>
    </section>
  );
}
