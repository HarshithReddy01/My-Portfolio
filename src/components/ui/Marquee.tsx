import { Icon } from "./Icon";
import styles from "./Marquee.module.css";

interface MarqueeProps {
  items: string[];
  label: string;
}

export function Marquee({ items, label }: MarqueeProps) {
  return (
    <section className={styles.marquee} aria-label={label}>
      <ul className="visually-hidden">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className={styles.track} aria-hidden="true">
        {[0, 1].map((copy) => (
          <div key={copy} className={styles.group}>
            {items.map((item) => (
              <span key={`${copy}-${item}`} className={styles.item}>
                {item}
                <Icon name="sparkle" size={18} strokeWidth={1.4} className={styles.star} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
