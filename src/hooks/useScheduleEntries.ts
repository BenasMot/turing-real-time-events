import { getEvents } from "@/queries/getEvents";
import { getReviews } from "@/queries/getReviews";
import { eventToScheduleEvent } from "@/utils/eventToScheduleEvent";
import { reviewToSchedulereview } from "@/utils/reviewToScheduleReview";
import { useQuery } from "@tanstack/react-query";

export const useScheduleEntries = () => {
  const { data } = useQuery({
    queryKey: ["scheduleEntries"],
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
    refetchInterval: 60 * 1000,
  });

  return data?.entries || [];
};
