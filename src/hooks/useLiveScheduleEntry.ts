import type { ScheduleEntry } from "@/types/ScheduleEntry";
import { useScheduleEntries } from "./useScheduleEntries";

export interface LiveScheduleEntryResult {
  entry?: ScheduleEntry;
}

export const useLiveScheduleEntry = (): LiveScheduleEntryResult => {
  const entries = useScheduleEntries();
  // eslint-disable-next-line react-hooks/purity
  const now = Date.now();

  let live: ScheduleEntry | undefined;

  for (const entry of entries) {
    const start = entry.start?.getTime?.() ?? Number(entry.start);
    const end = entry.end?.getTime?.() ?? Number(entry.end);

    if (
      Number.isFinite(start) &&
      Number.isFinite(end) &&
      start <= now &&
      now < end
    ) {
      live = entry;
      break;
    }
  }

  return { entry: live };
};
