import { REVIEWS } from "@/mockData/reviews";
import { Review } from "@/types/Review";
import { sleep } from "@/utils/sleep";

export const getReviews = async (): Promise<Review[]> => {
  await sleep(350);
  return Promise.resolve(REVIEWS);
};
