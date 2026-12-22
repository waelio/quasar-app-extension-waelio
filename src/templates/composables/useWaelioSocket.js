import { onUnmounted, ref } from "vue";
import { WaelioSocket } from "@waelio/sockets";
import { waelioConfig } from "src/utils/waelioConfig";

export function useWaelioSocket(url, options = {}) {
  const targetUrl =
    url ||
    import.meta.env.VITE_WAELIO_SOCKET_URL ||
    waelioConfig.get("sockets:url", "");

  const isConnected = ref(false);
  const lastMessage = ref(null);
  const lastError = ref(null);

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

  function connect() {
    socket?.connect();
  }

  function disconnect() {
    socket?.disconnect();
    isConnected.value = false;
  }

  function send(payload) {
    socket?.send(payload);
  }

  function on(type, handler) {
    socket?.on(type, handler);
    return () => {
      socket?.off(type, handler);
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
