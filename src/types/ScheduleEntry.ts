import { Event } from "./Event";
import { Review } from "./Review";

export const enum ScheduleEntryType {
  event = "event",
  review = "review",
}

export interface ScheduleEvent extends Omit<Event, "start" | "end"> {
  type: ScheduleEntryType.event;
  start: Date;
  end: Date;
}

export interface ScheduleReview extends Omit<Review, "start" | "end"> {
  type: ScheduleEntryType.review;
  start: Date;
  end: Date;
}

export type ScheduleEntry = ScheduleEvent | ScheduleReview;
