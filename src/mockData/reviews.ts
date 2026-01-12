import { Review, ReviewState } from "@/types/Review";
import { getOffsetDate } from "./mockDate";

export const REVIEWS: Review[] = [
  {
    id: 201,
    summary: "Capstone project",
    url: "#",
    state: ReviewState.pending,
    start: getOffsetDate(-1, 9, 0).toISOString(),
    end: getOffsetDate(-1, 9, 45).toISOString(),
  },
  {
    id: 202,
    summary: "Capstone project",
    url: "#",
    state: ReviewState.completed,
    start: getOffsetDate(0, 10, 0).toISOString(),
    end: getOffsetDate(0, 13, 45).toISOString(),
  },
  {
    id: 203,
    summary: "Open session (JTL Lina)",
    url: "#",
    state: ReviewState.in_progress,
    start: getOffsetDate(0, 13, 0).toISOString(),
    end: getOffsetDate(0, 13, 45).toISOString(),
  },
  {
    id: 204,
    summary: "Capstone project",
    url: "#",
    state: ReviewState.pending,
    start: getOffsetDate(1, 11, 0).toISOString(),
    end: getOffsetDate(1, 11, 45).toISOString(),
  },
];
