import { apiClient } from "../../services/api/client";
import { Review, ReviewPage } from "./types";

export type CreateReviewInput = {
  bookingId: string;
  rating: number;
  comment?: string;
};

export const createReview = async (input: CreateReviewInput): Promise<Review> => {
  const response = await apiClient.post<Review>("/reviews", input);
  return response.data;
};

export const getUserReviews = async (userId: string, page = 1, pageSize = 20): Promise<ReviewPage> => {
  const response = await apiClient.get<ReviewPage>(`/reviews/user/${userId}`, {
    params: { page, pageSize },
  });
  return response.data;
};
