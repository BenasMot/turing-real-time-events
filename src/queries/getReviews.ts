import { REVIEWS } from "@/mockData/reviews";
import { Review } from "@/types/Review";

export const getReviews = async (): Promise<Review[]> => {
  return Promise.resolve(REVIEWS);
};
