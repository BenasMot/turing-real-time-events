import { getEvents } from "@/queries/getEvents";
import { getReviews } from "@/queries/getReviews";
import { eventToScheduleEvent } from "@/utils/eventToScheduleEvent";
import { reviewToSchedulereview } from "@/utils/reviewToScheduleReview";
import { useQuery } from "@tanstack/react-query";

const QUERY_KEY = ["scheduleEntries"] as const;

function msUntilNextMinute(nowMs: number) {
  const nextMinuteMs = Math.ceil(nowMs / 60000) * 60000;
  return nextMinuteMs - nowMs;
}

export const useScheduleEntries = () => {
  const { data } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: async () => {
      const [events, reviews] = await Promise.all([getEvents(), getReviews()]);
      const scheduleEvents = events.map(eventToScheduleEvent);
      const scheduleReviews = reviews.map(reviewToSchedulereview);

      const entries = [scheduleEvents, scheduleReviews]
        .flat()
        .toSorted(
          (entry1, entry2) => entry1.start.valueOf() - entry2.start.valueOf(),
        );

      return { entries };
    },
    refetchInterval: () => {
      const nowMs = Date.now();
      const delay = msUntilNextMinute(nowMs);
      return delay === 0 ? 60_000 : delay;
    },
  });

  return data?.entries || [];
};
