import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getSocket } from "../../services/socket/client";
import { Message } from "./types";
import { fetchMessages } from "./api";

export type UseChatRoomState = {
  messages: Message[];
  isLoading: boolean;
  unreadCount: number;
  sendMessage: (body: string) => Promise<void>;
  markRead: () => Promise<void>;
  loadMore: () => Promise<void>;
  onScrollToBottom: () => void;
};

export const useChatRoom = (bookingId: string, userId: string): UseChatRoomState => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const loadingMore = useRef(false);
  const joining = useRef(false);

  const joinRoom = useCallback(async () => {
    if (joining.current) return;
    joining.current = true;
    const socket = await getSocket();
    socket.emit("chat:join", bookingId);
    joining.current = false;
  }, [bookingId]);

  const loadInitial = useCallback(async () => {
    setIsLoading(true);
    try {
      const page = await fetchMessages(bookingId);
      setMessages(page.items);
      setNextCursor(page.nextCursor ?? null);
    } finally {
      setIsLoading(false);
    }
  }, [bookingId]);

  const loadMore = useCallback(async () => {
    if (!nextCursor || loadingMore.current) return;
    loadingMore.current = true;
    try {
      const page = await fetchMessages(bookingId, nextCursor);
      setMessages((prev) => [...page.items, ...prev]);
      setNextCursor(page.nextCursor ?? null);
    } finally {
      loadingMore.current = false;
    }
  }, [bookingId, nextCursor]);

  const sendMessage = useCallback(async (body: string) => {
    const trimmed = body.trim();
    if (!trimmed) return;

    const optimistic: Message = {
      id: `optimistic-${Date.now()}`,
      chatRoomId: bookingId,
      senderId: userId,
      body: trimmed,
      type: "TEXT",
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, optimistic]);

    const socket = await getSocket();
    socket.emit("chat:send", { bookingId, body: trimmed, type: "TEXT" });
  }, [bookingId, userId]);

  const markRead = useCallback(async () => {
    const socket = await getSocket();
    socket.emit("chat:mark-read", { bookingId });
  }, [bookingId]);

  useEffect(() => {
    void joinRoom();
    void loadInitial();
    void markRead();

    let mounted = true;

    const setup = async () => {
      const socket = await getSocket();

      const onMessage = (payload: { bookingId: string; message: Message }) => {
        if (payload.bookingId !== bookingId) return;
        if (!mounted) return;
        setMessages((prev) => [...prev, payload.message]);
      };

      const onUnread = (payload: { bookingId: string; count: number }) => {
        if (payload.bookingId !== bookingId) return;
        setUnreadCount(payload.count);
      };

      socket.on("chat:new-message", onMessage);
      socket.on("chat:unread-count", onUnread);

      return () => {
        socket.off("chat:new-message", onMessage);
        socket.off("chat:unread-count", onUnread);
      };
    };

    let cleanup: (() => void) | undefined;
    setup().then((fn) => (cleanup = fn));

    return () => {
      mounted = false;
      if (cleanup) cleanup();
    };
  }, [bookingId, joinRoom, loadInitial, markRead]);

  const onScrollToBottom = useCallback(() => {
    if (unreadCount > 0) {
      setUnreadCount(0);
      void markRead();
    }
  }, [unreadCount, markRead]);

  return useMemo(() => ({
    messages,
    isLoading,
    unreadCount,
    sendMessage,
    markRead,
    loadMore,
    onScrollToBottom,
  }), [messages, isLoading, unreadCount, sendMessage, markRead, loadMore, onScrollToBottom]);
};
