import { useMemo } from "react";
import { ChatPreview } from "./types";

export type BookingSummary = {
  id: string;
  explorerId: string;
  companionId: string;
  companionName?: string | null;
  explorerName?: string | null;
  companionAvatarUrl?: string | null;
  explorerAvatarUrl?: string | null;
  lastMessage?: string | null;
  lastMessageAt?: string | null;
  unreadCount?: number;
};

export const useChatList = (bookings: BookingSummary[], userId: string): ChatPreview[] => {
  return useMemo(() => {
    return bookings.map((booking) => {
      const isExplorer = booking.explorerId === userId;
      const name = isExplorer ? booking.companionName ?? "Companion" : booking.explorerName ?? "Explorer";
      const avatarUrl = isExplorer ? booking.companionAvatarUrl : booking.explorerAvatarUrl;
      const peerId = isExplorer ? booking.companionId : booking.explorerId;
      return {
        bookingId: booking.id,
        userId: peerId,
        name,
        avatarUrl,
        lastMessage: booking.lastMessage ?? null,
        lastMessageAt: booking.lastMessageAt ?? null,
        unreadCount: booking.unreadCount ?? 0,
      };
    });
  }, [bookings, userId]);
};
