import { useScrollProgress } from "../../hooks/useScrollProgress";
import { useScrollState } from "../../hooks/useScrollState";
import { ScrollController } from "../../services/ScrollController";
import { cx } from "../../utils/cx";
import { Icon } from "../ui/Icon";
import styles from "./BackToTop.module.css";

export function BackToTop() {
  const ref = useScrollProgress<HTMLButtonElement>();
  const { pastFold } = useScrollState();

  return (
    <button
      ref={ref}
      type="button"
      className={cx(styles.button, pastFold && styles.visible)}
      onClick={() => ScrollController.scrollToTop()}
      aria-label="Back to top"
      tabIndex={pastFold ? 0 : -1}
    >
      <svg className={styles.ring} viewBox="0 0 48 48" aria-hidden="true">
        <circle className={styles.track} cx="24" cy="24" r="22" pathLength={1} />
        <circle className={styles.progress} cx="24" cy="24" r="22" pathLength={1} />
      </svg>
      <Icon name="arrow-up" size={18} />
    </button>
  );
}
