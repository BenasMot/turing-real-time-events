import styles from "../EventCard.module.css";
import type { ScheduleEventKind } from "../EventCard";

export interface KindLabelProps {
  kind: ScheduleEventKind;
}

export default function KindLabel(props: KindLabelProps) {
  const { kind } = props;

  return (
    <div className={styles.kind} data-kind={kind}>
      {kind === "session"
        ? "SESSION"
        : kind === "meeting"
          ? "MEETING"
          : "CORRECTION"}
    </div>
  );
}
