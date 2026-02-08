import { io, Socket } from "socket.io-client";
import { getTokens } from "../auth/storage";

const SOCKET_URL = process.env.EXPO_PUBLIC_WS_URL ?? "";

let socket: Socket | null = null;

export const getSocket = async () => {
  if (socket) return socket;

  const { accessToken } = await getTokens();
  socket = io(SOCKET_URL, {
    path: "/ws",
    autoConnect: true,
    transports: ["websocket"],
    auth: { token: accessToken ?? undefined },
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
  });

  return socket;
};

export const reconnectSocket = async () => {
  if (!socket) {
    return getSocket();
  }

  const { accessToken } = await getTokens();
  socket.auth = { token: accessToken ?? undefined };
  if (!socket.connected) {
    socket.connect();
  }
  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
  }
};
