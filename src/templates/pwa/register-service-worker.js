import { register } from "register-service-worker";
import { Loading, Notify } from "quasar";

// The ready(), registered(), cached(), updatefound() and updated()
// events pass a ServiceWorkerRegistration instance in their arguments.
// https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerRegistration

register(import.meta.env.SERVICE_WORKER_FILE, {
  registrationOptions: { scope: "./" },

  ready() {
    // Service worker is active.
  },

  registered() {
    // Service worker has been registered.
  },

  cached() {
    // Content has been cached for offline use.
  },

  updatefound() {
    // New content is downloading.
  },

  updated(registration) {
    Notify.create({
      message: "A new version of this app is available.",
      color: "primary",
      icon: "cloud_download",
      timeout: 0,
      actions: [
        {
          label: "Update",
          color: "white",
          handler() {
            if (registration?.waiting) {
              navigator.serviceWorker.addEventListener("controllerchange", () => {
                window.location.reload();
              });
              Loading.show({
                delay: 0,
                message: "Updating the app...",
              });
              registration.waiting.postMessage({ type: "SKIP_WAITING" });
            } else {
              window.location.reload();
            }
          },
        },
        {
          label: "Dismiss",
          color: "grey-4",
        },
      ],
    });
  },

  offline() {
    Notify.create({
      message: "You are offline. Cached content remains available.",
      color: "warning",
      icon: "cloud_off",
    });
  },

  error(err) {
    console.error("Error during service worker registration:", err);
  },
});
