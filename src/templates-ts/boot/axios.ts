import { defineBoot } from "#q-app";
import axios, { type AxiosInstance } from "axios";
import { Cookies } from "quasar";
import { waelioConfig } from "@/utils/waelioConfig";

declare module "vue" {
  interface ComponentCustomProperties {
    $axios: AxiosInstance;
    $api: AxiosInstance;
  }
}

const baseURL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ||
  waelioConfig.get<string>("api:baseURL", "");

const api = axios.create({
  ...(baseURL ? { baseURL } : {}),
});

export default defineBoot((ctx) => {
  const { app } = ctx;
  const ssrContext =
    "ssrContext" in ctx
      ? (ctx as { ssrContext?: Parameters<typeof Cookies.parseSSR>[0] })
          .ssrContext
      : undefined;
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
    (error: unknown) => Promise.reject(error),
  );

  app.config.globalProperties.$axios = axios;
  app.config.globalProperties.$api = api;
});

export { api, axios };
