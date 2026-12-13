import type { Profile } from "../../models/Profile";
import type { ContourPeak } from "../../services/ContourField";
import { HashRouter } from "../../services/HashRouter";
import { Icon } from "../ui/Icon";
import { Reveal } from "../ui/Reveal";
import { TopoBackground } from "../ui/TopoBackground";
import styles from "./Contact.module.css";

interface ContactProps {
  profile: Profile;
}

const CONTACT_PEAKS: ContourPeak[] = [
  { x: 1180, y: 520, radius: 620, rings: 18 },
  { x: 120, y: 80, radius: 360, rings: 10, stretchX: 1.4, stretchY: 0.75 },
];

export function Contact({ profile }: ContactProps) {
  const channels = profile.channels;
  const email = profile.email;

  return (
    <section id="contact" className={styles.contact}>
      <TopoBackground tone="dark" seed={41} peaks={CONTACT_PEAKS} />
      <div className={`container ${styles.inner}`}>
        <Reveal>
          <h2 className={styles.title}>
            Let's shape places <em>that listen.</em>
          </h2>
        </Reveal>
        <Reveal delay={180}>
          <p className={styles.text}>
            For studio collaborations, opportunities, or conversations about community-centered landscape design, I'd love to
            hear from you.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className={styles.actions}>
            {email ? (
              <a className={styles.primary} href={`mailto:${email}`}>
                <Icon name="mail" size={18} />
                Email me
              </a>
            ) : (
              <a className={styles.primary} href={HashRouter.href("/work")}>
                <Icon name="eye" size={18} />
                See my work
              </a>
            )}
            <a className={styles.secondary} href={HashRouter.href("/")}>
              Back to home
              <Icon name="arrow-right" size={16} />
            </a>
          </div>
        </Reveal>
        {channels.length > 0 && (
          <div className={styles.channels}>
            {channels.map((channel, index) => (
              <Reveal key={channel.id} delay={index * 90}>
                <a
                  className={styles.channel}
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noreferrer" : undefined}
                >
                  <span className={styles.channelIcon}>
                    <Icon name={channel.icon} size={20} />
                  </span>
                  <span className={styles.channelText}>
                    <small>{channel.label}</small>
                    <span>{channel.value}</span>
                  </span>
                  <Icon name="arrow-up-right" size={18} className={styles.channelArrow} />
                </a>
              </Reveal>
            ))}
          </div>
        )}
        <Reveal delay={120}>
          <dl className={styles.details}>
            <div className={styles.detail}>
              <dt>Studying</dt>
              <dd>
                {profile.department}
                <br />
                {profile.school}
              </dd>
            </div>
            <div className={styles.detail}>
              <dt>Campus</dt>
              <dd>{profile.campusLabel}</dd>
            </div>
            <div className={styles.detail}>
              <dt>Hometown</dt>
              <dd>{profile.hometownLabel}</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
