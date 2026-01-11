import {
  SCHEDULE_ENTRIES_QUERY_KEY,
  scheduleEntriesQueryFn,
} from "@/queries/scheduleEntriesQuery";
import { useQuery } from "@tanstack/react-query";

function msUntilNextMinute(nowMs: number) {
  const nextMinuteMs = Math.ceil(nowMs / 60000) * 60000;
  return nextMinuteMs - nowMs;
}

export const useScheduleEntries = () => {
  const { data } = useQuery({
    queryKey: SCHEDULE_ENTRIES_QUERY_KEY,
    queryFn: scheduleEntriesQueryFn,
    refetchInterval: () => {
      const nowMs = Date.now();
      const delay = msUntilNextMinute(nowMs);
      return delay === 0 ? 60_000 : delay;
    },
  });

  return data?.entries || [];
};
