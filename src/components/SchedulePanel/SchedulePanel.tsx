"use client";

import { useGroupedScheduleEntries } from "@/hooks/useGroupedScheduleEntries";
import { useScheduleEntries } from "@/hooks/useScheduleEntries";

import SectionTitle from "./components/SectionTitle";
import ScheduleEventCard from "../EventCard/EventCard";
import styles from "./SchedulePanel.module.css";

export default function SchedulePanel() {
  const entries = useScheduleEntries();
  const groups = useGroupedScheduleEntries(entries);

  return (
    <aside className={styles.panel} aria-label="Schedule panel">
      <div className={styles.header}>
        <h2 className={styles.title}>{"My schedule"}</h2>
      </div>

      <div className={styles.sections}>
        {groups.map((group) => (
          <div key={group.day.toISOString()} className={styles.section}>
            <SectionTitle day={group.day} />

            {group.entries.length === 0 ? (
              <div className={styles.emptyState}>No events today.</div>
            ) : (
              <div className={styles.items}>
                {group.entries.map((item) => (
                  <ScheduleEventCard
                    key={`${item.type}:${item.id}`}
                    entry={item}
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
