import { useState, type CSSProperties } from "react";
import type { CommunityInsights, VoteResult } from "../../models/Project";
import { useInView } from "../../hooks/useInView";
import { Formatter } from "../../utils/Formatter";
import { cx } from "../../utils/cx";
import { Reveal } from "../ui/Reveal";
import styles from "./CommunityVoices.module.css";

interface CommunityVoicesProps {
  insights: CommunityInsights;
}

export function CommunityVoices({ insights }: CommunityVoicesProps) {
  return (
    <div className={styles.voices}>
      <Reveal className={styles.cardWrap}>
        <VoteChart insights={insights} />
      </Reveal>
      <Reveal delay={120} className={styles.cardWrap}>
        <ElderThemes insights={insights} />
      </Reveal>
    </div>
  );
}

function VoteChart({ insights }: CommunityVoicesProps) {
  const [ref, visible] = useInView<HTMLDivElement>({ threshold: 0.35 });
  const [view, setView] = useState<"chart" | "table">("chart");
  const [focused, setFocused] = useState<string | null>(null);
  const ranked = insights.ranked;
  const describe = (item: VoteResult) =>
    `${item.votes} dots · ${Formatter.percent(item.votes, insights.total)} of ${insights.total}`;

  return (
    <div ref={ref} className={styles.card}>
      <header className={styles.cardHead}>
        <div>
          <h4 className={styles.cardTitle}>What the community prioritized</h4>
          <p className={styles.cardSub}>Dot votes summarized on the visioning boards · {insights.total} dots</p>
        </div>
        <div className={styles.toggle} role="group" aria-label="Show results as">
          <button type="button" aria-pressed={view === "chart"} onClick={() => setView("chart")}>
            Chart
          </button>
          <button type="button" aria-pressed={view === "table"} onClick={() => setView("table")}>
            Table
          </button>
        </div>
      </header>

      {view === "chart" ? (
        <ul className={styles.chart} aria-label="Dot votes by idea, highest first">
          {ranked.map((item, index) => {
            const width = `${((item.votes / insights.max) * 100).toFixed(2)}%`;
            const active = focused === item.label;
            return (
              <li
                key={item.label}
                className={cx(styles.row, focused !== null && !active && styles.dim)}
                tabIndex={0}
                aria-label={`${item.label}: ${describe(item)}`}
                onMouseEnter={() => setFocused(item.label)}
                onMouseLeave={() => setFocused(null)}
                onFocus={() => setFocused(item.label)}
                onBlur={() => setFocused(null)}
                style={{ "--w": visible ? width : "0%", "--delay": `${index * 130}ms` } as CSSProperties}
              >
                <span className={styles.rowLabel} aria-hidden="true">
                  {item.label}
                </span>
                <span className={styles.barArea} aria-hidden="true">
                  <span className={styles.bar} />
                  <span className={styles.value}>{item.votes}</span>
                  {active && (
                    <span className={styles.tooltip} role="presentation">
                      {describe(item)}
                    </span>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      ) : (
        <table className={styles.table}>
          <caption className="visually-hidden">Dot votes by idea</caption>
          <thead>
            <tr>
              <th scope="col">Idea</th>
              <th scope="col">Dots</th>
              <th scope="col">Share</th>
            </tr>
          </thead>
          <tbody>
            {ranked.map((item) => (
              <tr key={item.label}>
                <th scope="row">{item.label}</th>
                <td>{item.votes}</td>
                <td>{Formatter.percent(item.votes, insights.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {ranked.length > 1 && (
        <div className={styles.highlight}>
          <span className={styles.summaryLabel}>Top priorities</span>
          <span className={styles.highlightText}>
            {ranked[0].label} and {ranked[1].label.toLowerCase()} together drew{" "}
            {Formatter.percent(ranked[0].votes + ranked[1].votes, insights.total)} of all dots
          </span>
        </div>
      )}
    </div>
  );
}

function ElderThemes({ insights }: CommunityVoicesProps) {
  const [ref, visible] = useInView<HTMLDivElement>({ threshold: 0.3 });

  return (
    <div ref={ref} className={cx(styles.card, visible && styles.cloudVisible)}>
      <header className={styles.cardHead}>
        <div>
          <h4 className={styles.cardTitle}>What the Elders emphasized</h4>
          <p className={styles.cardSub}>Discussion themes from the meeting with the Elders · larger words came up more</p>
        </div>
      </header>
      <ul className={styles.cloud} aria-label="Discussion themes">
        {insights.words.map((word, index) => (
          <li
            key={word.text}
            className={cx(styles.word, styles[`w${word.weight}`])}
            style={{ "--weight": word.weight, "--i": index } as CSSProperties}
          >
            {word.text}
          </li>
        ))}
      </ul>
      <div className={styles.summary}>
        <span className={styles.summaryLabel}>Summary</span>
        <span className={styles.summaryText}>{insights.elderTheme}</span>
      </div>
    </div>
  );
}
