export type Message = {
  id: string;
  chatRoomId: string;
  senderId: string;
  body: string;
  type: "TEXT";
  createdAt: string;
};

export type ChatPreview = {
  bookingId: string;
  userId: string;
  name: string;
  avatarUrl?: string | null;
  lastMessage?: string | null;
  lastMessageAt?: string | null;
  unreadCount: number;
};
