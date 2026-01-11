import { type ScheduleEntry } from "@/types/ScheduleEntry";
import { useMemo } from "react";

export type GroupedScheduleEntries = Array<{
  day: Date;
  entries: ScheduleEntry[];
}>;

export const useGroupedScheduleEntries = (
  entries: ScheduleEntry[],
): GroupedScheduleEntries => {
  return useMemo(() => {
    const byDay = new Map<string, { day: Date; entries: ScheduleEntry[] }>();

    entries.forEach((entry) => {
      const key = entry.start.toLocaleDateString();
      const dayExists = byDay.get(key);

      if (dayExists) {
        dayExists.entries.push(entry);
      } else {
        byDay.set(key, {
          day: entry.start,
          entries: [entry],
        });
      }
    });

    return Array.from(byDay.values());
  }, [entries]);
};
