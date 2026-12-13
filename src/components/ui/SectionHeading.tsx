import { Reveal } from "./Reveal";
import { cx } from "../../utils/cx";
import styles from "./SectionHeading.module.css";

interface SectionHeadingProps {
  title: string;
  accent?: string;
  lead?: string;
  tone?: "light" | "dark";
  align?: "start" | "split";
}

export function SectionHeading({ title, accent, lead, tone = "light", align = "start" }: SectionHeadingProps) {
  return (
    <header className={cx(styles.heading, tone === "dark" && styles.dark, align === "split" && styles.split)}>
      <Reveal>
        <h2 className={styles.title}>
          {title}
          {accent && (
            <>
              {" "}
              <em>{accent}</em>
            </>
          )}
        </h2>
      </Reveal>
      {lead && (
        <Reveal delay={120}>
          <p className={styles.lead}>{lead}</p>
        </Reveal>
      )}
    </header>
  );
}
