import type { ImageAsset } from "../../models/ImageAsset";
import type { Profile } from "../../models/Profile";
import { HashRouter } from "../../services/HashRouter";
import { ScrollController } from "../../services/ScrollController";
import { Icon } from "../ui/Icon";
import { SplitText } from "../ui/SplitText";
import { TopoBackground } from "../ui/TopoBackground";
import { ArchSlideshow } from "./ArchSlideshow";
import styles from "./Hero.module.css";

interface HeroProps {
  profile: Profile;
  slides: ImageAsset[];
}

export function Hero({ profile, slides }: HeroProps) {
  return (
    <section id="home" className={styles.hero}>
      <TopoBackground />
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <h1 className={styles.name}>
            <span className="visually-hidden">{profile.fullName}</span>
            <SplitText text={profile.firstName} className={styles.line} charClassName={styles.char} />
            <SplitText
              text={profile.lastName}
              startIndex={profile.firstName.length}
              className={styles.lineAccent}
              charClassName={styles.char}
            />
          </h1>
          <p className={styles.tagline}>{profile.tagline}</p>
          <p className={styles.intro}>{profile.intro}</p>
          <div className={styles.actions}>
            <a href={HashRouter.href("/work")} className={styles.primary}>
              Explore my work
              <Icon name="arrow-right" size={18} />
            </a>
            <a href={HashRouter.href("/about")} className={styles.secondary}>
              About me
            </a>
          </div>
        </div>
        <div className={styles.visual}>
          <ArchSlideshow images={slides} />
        </div>
      </div>
      <div className={`container ${styles.meta}`}>
        <div className={styles.metaItem}>
          <span className={styles.metaLabel}>Studying in</span>
          <span className={styles.metaValue}>{profile.campusLabel}</span>
        </div>
        <div className={styles.metaItem}>
          <span className={styles.metaLabel}>Hometown</span>
          <span className={styles.metaValue}>{profile.hometownLabel}</span>
        </div>
        <div className={styles.metaItem}>
          <span className={styles.metaLabel}>Program</span>
          <span className={styles.metaValue}>
            {profile.degreeShort} · {profile.department}
          </span>
        </div>
        <button type="button" className={styles.scrollCue} onClick={() => ScrollController.scrollTo("explore")}>
          <span>Scroll</span>
          <span className={styles.scrollLine} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
