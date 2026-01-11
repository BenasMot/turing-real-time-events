import * as React from "react";
import ScheduleEventCard, {
  type ScheduleEventKind,
  type ScheduleEventState,
} from "./ScheduleEventCard";
import styles from "./SchedulePanel.module.css";
import { Event } from "@/types/Event";
import { Review } from "@/types/Review";

export type ScheduleItem = {
  id: string;
  title: string;
  href?: string;
  kind: ScheduleEventKind;
  state: ScheduleEventState;
  statusLabel?: string;
  startTime: string;
  endTime: string;
};

export type ScheduleSection = {
  id: string;
  title: string;
  items: ScheduleItem[];
};

export interface SchedulePanelProps {
  title?: string;
  sections?: ScheduleSection[];
  className?: string;
  onItemClick?: (item: ScheduleItem) => void;
}

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function formatTimeHHMM(d: Date) {
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

function byStartTimeAsc(a: ScheduleItem, b: ScheduleItem) {
  return a.startTime.localeCompare(b.startTime);
}

function mapEventToItem(ev: Event, now: Date): ScheduleItem {
  const start = new Date(ev.start);
  const end = new Date(ev.end);

  // In this boilerplate, Events are "neutral" unless they are in the past.
  const isPast = end.getTime() < now.getTime();
  const state: ScheduleEventState = isPast ? "past" : "neutral";

  return {
    id: `event:${ev.id}`,
    title: ev.summary,
    href: ev.url,
    kind: ev.category === "meeting" ? "meeting" : "session",
    state,
    startTime: formatTimeHHMM(start),
    endTime: formatTimeHHMM(end),
  };
}

function mapReviewToItem(review: Review, now: Date): ScheduleItem {
  const start = new Date(review.start);
  const end = new Date(review.end);

  // Mapping based on provided states:
  // - pending: neutral (unless overdue)
  // - in_progress: in_progress (show Live)
  // - completed: past
  //
  // Overdue is a label; here we treat a "pending" review that already ended as overdue.
  const isPast = end.getTime() < now.getTime();
  const isOverdue = review.state === "pending" && isPast;

  let state: ScheduleEventState = "neutral";
  let statusLabel: string | undefined;

  if (review.state === "completed") {
    state = "past";
  } else if (review.state === "in_progress") {
    state = "in_progress";
    statusLabel = "Live";
  } else if (isOverdue) {
    state = "overdue";
    statusLabel = "Overdue";
  } else {
    state = "neutral";
  }

  return {
    id: `review:${review.id}`,
    title: review.summary,
    href: review.url,
    kind: "correction",
    state,
    statusLabel,
    startTime: formatTimeHHMM(start),
    endTime: formatTimeHHMM(end),
  };
}

function buildMockSections(now: Date): ScheduleSection[] {
  // NOTE: This is intentionally mocked; we’ll wire it to APIs later.
  // We set dates relative to "now" so the visual states make sense regardless of when you run it.
  const today = new Date(now);
  const y = today.getFullYear();
  const m = today.getMonth();
  const d = today.getDate();

  const mk = (dayOffset: number, hh: number, mm: number) =>
    new Date(y, m, d + dayOffset, hh, mm, 0, 0).toISOString();

  const events: Event[] = [
    {
      id: 101,
      summary: "Stand-up",
      url: "#",
      category: "meeting",
      start: mk(0, 15, 0),
      end: mk(0, 15, 45),
    },
    {
      id: 102,
      summary: "A/B testing and regressions operations analyzin…",
      url: "#",
      category: "open_session",
      start: mk(0, 14, 0),
      end: mk(0, 14, 45),
    },
    {
      id: 103,
      summary: "Open session (JTL Timofei)",
      url: "#",
      category: "open_session",
      start: mk(0, 14, 0),
      end: mk(0, 14, 45),
    },
    {
      id: 104,
      summary: "Open session (JTL Lina)",
      url: "#",
      category: "open_session",
      start: mk(1, 9, 0),
      end: mk(1, 9, 45),
    },
    {
      id: 105,
      summary: "Open session (JTL Lukas)",
      url: "#",
      category: "open_session",
      start: mk(1, 10, 0),
      end: mk(1, 10, 45),
    },
  ];

  const reviews: Review[] = [
    {
      id: 201,
      summary: "Capstone project",
      url: "#",
      state: "pending",
      // Force a completed-in-the-past pending review so it shows "Overdue"
      start: mk(-1, 9, 0),
      end: mk(-1, 9, 45),
    },
    {
      id: 202,
      summary: "Capstone project",
      url: "#",
      state: "completed",
      start: mk(0, 9, 0),
      end: mk(0, 9, 45),
    },
    {
      id: 203,
      summary: "Open session (JTL Lina)",
      url: "#",
      state: "in_progress",
      // If it’s not actually "now", it still renders in-progress for boilerplate purposes.
      start: mk(0, 13, 0),
      end: mk(0, 13, 45),
    },
    {
      id: 204,
      summary: "Capstone project",
      url: "#",
      state: "pending",
      start: mk(1, 11, 0),
      end: mk(1, 11, 45),
    },
  ];

  const overdueItems = reviews
    .map((r) => mapReviewToItem(r, now))
    .filter((it) => it.state === "overdue")
    .sort(byStartTimeAsc);

  const todayItems = [
    ...events
      .filter((e) => new Date(e.start).getDate() === new Date(now).getDate())
      .map((e) => mapEventToItem(e, now)),
    ...reviews
      .filter((r) => new Date(r.start).getDate() === new Date(now).getDate())
      .map((r) => mapReviewToItem(r, now)),
  ].sort(byStartTimeAsc);

  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const tomorrowItems = [
    ...events
      .filter((e) => new Date(e.start).getDate() === tomorrow.getDate())
      .map((e) => mapEventToItem(e, now)),
    ...reviews
      .filter((r) => new Date(r.start).getDate() === tomorrow.getDate())
      .map((r) => mapReviewToItem(r, now)),
  ].sort(byStartTimeAsc);

  const todayLabel = `${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}, Today`;
  const tomorrowLabel = `${pad2(tomorrow.getMonth() + 1)}-${pad2(tomorrow.getDate())}, Tomorrow`;

  const sections: ScheduleSection[] = [];

  if (overdueItems.length > 0) {
    sections.push({
      id: "overdue",
      title: "Overdue",
      items: overdueItems,
    });
  }

  sections.push({
    id: "today",
    title: todayLabel,
    items: todayItems,
  });

  sections.push({
    id: "tomorrow",
    title: tomorrowLabel,
    items: tomorrowItems,
  });

  return sections;
}

export default function SchedulePanel(props: SchedulePanelProps) {
  const {
    title = "My schedule",
    sections = buildMockSections(new Date()),
    className,
    onItemClick,
  } = props;

  return (
    <aside className={cx(styles.panel, className)} aria-label="Schedule panel">
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
      </div>

      <div className={styles.sections}>
        {sections.map((section) => (
          <div key={section.id} className={styles.section}>
            <div className={styles.sectionTitle}>{section.title}</div>

            {section.items.length === 0 ? (
              <div className={styles.emptyState}>No events today.</div>
            ) : (
              <div className={styles.items}>
                {section.items.map((item) => (
                  <ScheduleEventCard
                    key={item.id}
                    title={item.title}
                    kind={item.kind}
                    startTime={item.startTime}
                    endTime={item.endTime}
                    state={item.state}
                    statusLabel={item.statusLabel}
                    href={item.href}
                    onClick={
                      onItemClick
                        ? () => {
                            onItemClick(item);
                          }
                        : undefined
                    }
                    aria-label={`${item.title} ${item.startTime}-${item.endTime}`}
                  />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
}
