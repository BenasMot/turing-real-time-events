import styles from "../EventCard.module.css";
import Times from "./Times";

export interface TopRowProps {
  title: string;
  startTime?: string;
  endTime?: string;
  statusLabel?: string;
  state: "neutral" | "in_progress" | "past" | "overdue";
  className?: string;
}

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export default function TopRow(props: TopRowProps) {
  const { title, startTime, endTime, statusLabel, state, className } = props;

  const showTimes = state !== "overdue";

  return (
    <div className={cx(styles.topRow, className)}>
      <div className={styles.title} title={title}>
        {title}
      </div>

      <div className={styles.rightMeta}>
        {statusLabel && (
          <div
            className={cx(
              styles.statusLabel,
              state === "overdue" && styles.statusLabel_overdue,
              state === "in_progress" && styles.statusLabel_live,
            )}
          >
            {statusLabel}
          </div>
        )}

        {showTimes ? <Times startTime={startTime} endTime={endTime} /> : null}
      </div>
    </div>
  );
}
