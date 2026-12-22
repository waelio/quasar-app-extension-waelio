import { onUnmounted, ref } from "vue";
import {
  WaelioSocket,
  type WaelioSocketOptions,
  type WsHandler,
  type WsMessage,
} from "@waelio/sockets";
import { waelioConfig } from "src/utils/waelioConfig";

export function useWaelioSocket(
  url?: string,
  options: WaelioSocketOptions = {},
) {
  const targetUrl =
    url ||
    (import.meta.env.VITE_WAELIO_SOCKET_URL as string | undefined) ||
    waelioConfig.get<string>("sockets:url", "");

  const isConnected = ref(false);
  const lastMessage = ref<WsMessage | null>(null);
  const lastError = ref<Event | null>(null);

  const socket = targetUrl ? new WaelioSocket(targetUrl, options) : null;

  if (socket) {
    socket.onOpen(() => {
      isConnected.value = true;
      lastError.value = null;
    });

    socket.onClose(() => {
      isConnected.value = false;
    });

    socket.onError((ev) => {
      lastError.value = ev;
    });

    socket.on("*", (msg) => {
      lastMessage.value = msg;
    });
  }

  function connect(): void {
    socket?.connect();
  }

  function disconnect(): void {
    socket?.disconnect();
    isConnected.value = false;
  }

  function send(payload: WsMessage | Record<string, unknown>): void {
    socket?.send(payload);
  }

  function on<T extends WsMessage = WsMessage>(
    type: string,
    handler: WsHandler<T>,
  ): () => void {
    socket?.on(type, handler);
    return () => {
      socket?.off(type, handler as WsHandler);
    };
  }

  onUnmounted(() => {
    disconnect();
  });

  return {
    socket,
    isConnected,
    lastMessage,
    lastError,
    connect,
    disconnect,
    send,
    on,
  };
}
