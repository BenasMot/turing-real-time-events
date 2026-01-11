import { Event, ScheduleEvent } from "@/types/Event";

export const eventToScheduleEvent = (event: Event): ScheduleEvent => ({
  type: "event",
  id: event.id,
  summary: event.summary,
  url: event.url,
  category: event.category,
  start: new Date(event.start),
  end: new Date(event.end),
});
