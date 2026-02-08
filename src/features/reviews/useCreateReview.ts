import { useCallback, useState } from "react";
import { createReview } from "./api";

export type UseCreateReview = {
  submitReview: (input: { bookingId: string; rating: number; comment?: string }) => Promise<void>;
  isSubmitting: boolean;
  error: string | null;
};

export const useCreateReview = (): UseCreateReview => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submitReview = useCallback(async (input: { bookingId: string; rating: number; comment?: string }) => {
    setIsSubmitting(true);
    setError(null);
    try {
      await createReview(input);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to submit review";
      setError(message);
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  return { submitReview, isSubmitting, error };
};
