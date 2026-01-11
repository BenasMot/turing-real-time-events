import { Event } from "@/types/Event";
import { getOffsetDate } from "./mockDate";

export const EVENTS: Event[] = [
  {
    id: 101,
    summary: "Stand-up",
    url: "#",
    category: "meeting",
    start: getOffsetDate(0, 15, 0).toISOString(),
    end: getOffsetDate(0, 15, 45).toISOString(),
  },
  {
    id: 102,
    summary: "A/B testing and regressions operations analyzin…",
    url: "#",
    category: "open_session",
    start: getOffsetDate(0, 14, 0).toISOString(),
    end: getOffsetDate(0, 14, 45).toISOString(),
  },
  {
    id: 103,
    summary: "Open session (JTL Timofei)",
    url: "#",
    category: "open_session",
    start: getOffsetDate(0, 14, 0).toISOString(),
    end: getOffsetDate(0, 14, 45).toISOString(),
  },
  {
    id: 104,
    summary: "Open session (JTL Lina)",
    url: "#",
    category: "open_session",
    start: getOffsetDate(1, 9, 0).toISOString(),
    end: getOffsetDate(1, 9, 45).toISOString(),
  },
  {
    id: 105,
    summary: "Open session (JTL Lukas)",
    url: "#",
    category: "open_session",
    start: getOffsetDate(1, 10, 0).toISOString(),
    end: getOffsetDate(1, 10, 45).toISOString(),
  },
];
