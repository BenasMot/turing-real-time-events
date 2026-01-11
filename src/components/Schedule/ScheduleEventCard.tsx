import * as React from "react";
import styles from "./ScheduleEventCard.module.css";

export type ScheduleEventKind = "session" | "meeting" | "correction";

export type ScheduleEventState = "neutral" | "in_progress" | "past" | "overdue";

export interface ScheduleEventCardProps {
  title: string;
  kind: ScheduleEventKind;

  startTime?: string;
  endTime?: string;

  state?: ScheduleEventState;

  /**
   * Right-side label (e.g. "Overdue" or "Live") shown on the top row.
   * When `state === "in_progress"`, you’ll typically set this to "Live".
   * When `state === "overdue"`, you’ll typically set this to "Overdue".
   */
  statusLabel?: string;

  /**
   * Optional click behavior. If omitted, the card is rendered non-interactive.
   * Note: "past" cards can still be clickable per your screenshot; this prop controls that.
   */
  onClick?: () => void;

  /**
   * Optional link wrapper. If provided, we render an <a> tag.
   * Prefer this for real navigation.
   */
  href?: string;

  className?: string;

  /**
   * For accessibility/automation.
   */
  "aria-label"?: string;
}

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export default function ScheduleEventCard(props: ScheduleEventCardProps) {
  const {
    title,
    kind,
    startTime,
    endTime,
    state = "neutral",
    statusLabel,
    onClick,
    href,
    className,
  } = props;

  const isInteractive = Boolean(href || onClick);

  const rootClassName = cx(
    styles.card,
    styles[`state_${state}`],
    isInteractive && styles.interactive,
    className,
  );

  const KindLabel = (
    <div className={styles.kind} data-kind={kind}>
      {kind === "session"
        ? "SESSION"
        : kind === "meeting"
          ? "MEETING"
          : "CORRECTION"}
    </div>
  );

  const Times = (
    <div className={styles.times} aria-label="time range">
      {startTime ? <div className={styles.time}>{startTime}</div> : null}
      {endTime ? <div className={styles.time}>{endTime}</div> : null}
    </div>
  );

  const TopRow = (
    <div className={styles.topRow}>
      <div className={styles.title} title={title}>
        {title}
      </div>

      <div className={styles.rightMeta}>
        {statusLabel ? (
          <div
            className={cx(
              styles.statusLabel,
              state === "overdue" && styles.statusLabel_overdue,
              state === "in_progress" && styles.statusLabel_live,
            )}
          >
            {statusLabel}
          </div>
        ) : (
          Times
        )}
      </div>
    </div>
  );

  const Content = (
    <>
      {TopRow}
      <div className={styles.bottomRow}>
        <div className={styles.kindWrap}>{KindLabel}</div>
        <div className={styles.timesWrap}>{statusLabel ? Times : null}</div>
      </div>
    </>
  );

  if (href) {
    return (
      <a className={rootClassName} href={href} aria-label={props["aria-label"]}>
        {Content}
      </a>
    );
  }

  if (onClick) {
    return (
      <button
        type="button"
        className={rootClassName}
        onClick={onClick}
        aria-label={props["aria-label"]}
      >
        {Content}
      </button>
    );
  }

  return (
    <div className={rootClassName} aria-label={props["aria-label"]}>
      {Content}
    </div>
  );
}
