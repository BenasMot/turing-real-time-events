export const enum ReviewState {
  pending = "pending",
  in_progress = "in_progress",
  completed = "completed",
}

export interface Review {
  id: number;
  summary: string;
  url: string;
  state: ReviewState;
  start: string; // ISO
  end: string; // ISO
}
