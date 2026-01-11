import { Review, ScheduleReview } from "@/types/Review";

export const reviewToSchedulereview = (review: Review): ScheduleReview => ({
  type: "review",
  id: review.id,
  summary: review.summary,
  url: review.url,
  state: review.state,
  start: new Date(review.start),
  end: new Date(review.end),
});
