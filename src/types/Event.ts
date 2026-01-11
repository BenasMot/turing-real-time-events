export const enum EventCategory {
  meeting = "meeting",
  open_session = "open_session",
}

export interface Event {
  id: number;
  summary: string;
  url: string;
  category: EventCategory;
  start: string; // ISO
  end: string; // ISO
}
