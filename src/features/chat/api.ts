import { apiClient } from "../../services/api/client";
import { Message } from "./types";

export type MessagePage = {
  items: Message[];
  nextCursor?: string | null;
};

export const fetchMessages = async (bookingId: string, cursor?: string): Promise<MessagePage> => {
  const response = await apiClient.get<{ items: Message[]; nextCursor?: string | null }>(
    `/chat/${bookingId}/messages`,
    {
      params: { cursor, limit: 50 },
    }
  );

  return {
    items: response.data.items,
    nextCursor: response.data.nextCursor ?? null,
  };
};
