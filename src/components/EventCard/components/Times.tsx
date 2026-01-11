import styles from "../EventCard.module.css";

export interface TimesProps {
  startTime?: string;
  endTime?: string;
}

export default function Times(props: TimesProps) {
  const { startTime, endTime } = props;

  return (
    <div className={styles.times} aria-label="time range">
      {startTime ? <div className={styles.time}>{startTime}</div> : null}
      {endTime ? <div className={styles.time}>{endTime}</div> : null}
    </div>
  );
}
