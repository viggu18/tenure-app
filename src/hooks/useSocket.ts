import { useEffect, useMemo, useRef, useState } from "react";

type SocketStatus = "connecting" | "open" | "closed";

type SocketMessage = {
  type: string;
  [key: string]: unknown;
};

export const useSocket = (url: string, token: string | null) => {
  const [status, setStatus] = useState<SocketStatus>("connecting");
  const [lastMessage, setLastMessage] = useState<SocketMessage | null>(null);
  const socketRef = useRef<WebSocket | null>(null);

  const fullUrl = useMemo(() => {
    if (!token) return null;
    return `${url}?token=${encodeURIComponent(token)}`;
  }, [url, token]);

  useEffect(() => {
    if (!fullUrl) return;

    const socket = new WebSocket(fullUrl);
    socketRef.current = socket;

    socket.onopen = () => setStatus("open");
    socket.onclose = () => setStatus("closed");
    socket.onerror = () => setStatus("closed");
    socket.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data) as SocketMessage;
        setLastMessage(payload);
      } catch {
        setLastMessage(null);
      }
    };

    return () => {
      socket.close();
    };
  }, [fullUrl]);

  const send = (message: SocketMessage) => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify(message));
    }
  };

  return { status, send, lastMessage };
};
