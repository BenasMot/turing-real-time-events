import { EventCategory } from "@/types/Event";
import { ReviewState } from "@/types/Review";
import { ScheduleEntry, ScheduleEntryType } from "@/types/ScheduleEntry";
import KindLabel from "./components/KindLabel";
import Times from "./components/Times";
import TopRow from "./components/TopRow";
import styles from "./EventCard.module.css";
import { cx } from "@/utils/cx";

export type ScheduleEventKind = "session" | "meeting" | "correction";

export type ScheduleEventState = "neutral" | "in_progress" | "past" | "overdue";

export interface ScheduleEventCardProps {
  entry: ScheduleEntry;
  className?: string;
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function formatTimeHHMM(d: Date) {
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

function getPresentation(entry: ScheduleEntry): {
  title: string;
  kind: ScheduleEventKind;
  state: ScheduleEventState;
  statusLabel?: string;
  startTime: string;
  endTime: string;
} {
  const startTime = formatTimeHHMM(entry.start);
  const endTime = formatTimeHHMM(entry.end);

  if (entry.type === ScheduleEntryType.event) {
    const isPast = entry.end.getTime() < Date.now();

    return {
      title: entry.summary,
      kind: entry.category === EventCategory.meeting ? "meeting" : "session",
      state: isPast ? "past" : "neutral",
      statusLabel: undefined,
      startTime,
      endTime,
    };
  }

  // review
  const isPast = entry.end.getTime() < Date.now();
  const isOverdue = entry.state === ReviewState.pending && isPast;

  let state: ScheduleEventState = "neutral";
  let statusLabel: string | undefined;

  if (entry.state === ReviewState.completed) {
    state = "past";
  } else if (entry.state === ReviewState.in_progress) {
    state = "in_progress";
    statusLabel = "Live";
  } else if (isOverdue) {
    state = "overdue";
    statusLabel = "Overdue";
  } else {
    state = "neutral";
  }

  return {
    title: entry.summary,
    kind: "correction",
    state,
    statusLabel,
    startTime,
    endTime,
  };
}

export default function ScheduleEventCard(props: ScheduleEventCardProps) {
  const { entry, className } = props;

  const { title, kind, startTime, endTime, state, statusLabel } =
    getPresentation(entry);

  const rootClassName = cx(
    styles.card,
    styles[`state_${state}`],
    styles.interactive,
    className,
  );

  const ariaLabel = `${entry.summary}, ${startTime}–${endTime}`;

  const handleClick = () => {
    // For now, navigate to the entry URL if present.
    // This is intentionally centralized here so it can later be swapped to open a modal.
    if (entry.url) {
      window.location.assign(entry.url);
    }
  };

  return (
    <button
      type="button"
      className={rootClassName}
      onClick={handleClick}
      aria-label={ariaLabel}
    >
      <div>
        <TopRow
          title={title}
          startTime={startTime}
          endTime={endTime}
          state={state}
          statusLabel={statusLabel}
        />

        <div className={styles.bottomRow}>
          <div className={styles.kindWrap}>
            <KindLabel kind={kind} />
          </div>

          <div className={styles.timesWrap}>
            {statusLabel && <Times startTime={startTime} endTime={endTime} />}
          </div>
        </div>
      </div>
    </button>
  );
}
