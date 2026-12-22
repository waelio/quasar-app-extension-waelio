import { defineBoot } from "#q-app";
import axios from "axios";
import { Cookies } from "quasar";
import { waelioConfig } from "@/utils/waelioConfig";

const baseURL =
  import.meta.env.VITE_API_BASE_URL || waelioConfig.get("api:baseURL", "");

const api = axios.create({
  ...(baseURL ? { baseURL } : {}),
});

export default defineBoot((ctx) => {
  const { app } = ctx;
  const ssrContext = "ssrContext" in ctx ? ctx.ssrContext : undefined;
  const cookies =
    import.meta.env.SSR && ssrContext ? Cookies.parseSSR(ssrContext) : Cookies;

  api.interceptors.request.use(
    (requestConfig) => {
      const token = cookies.get("token");
      if (token) {
        requestConfig.headers.Authorization = `Bearer ${token}`;
      }
      return requestConfig;
    },
    (error) => Promise.reject(error),
  );

  app.config.globalProperties.$axios = axios;
  app.config.globalProperties.$api = api;
});

export { api, axios };
