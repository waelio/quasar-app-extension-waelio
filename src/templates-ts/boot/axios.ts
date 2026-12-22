import { defineBoot } from "#q-app";
import axios, { type AxiosInstance } from "axios";
import { Cookies } from "quasar";
import { waelioConfig } from "src/utils/waelioConfig";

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

export default defineBoot(({ app, ssrContext }) => {
  const cookies = import.meta.env.SSR ? Cookies.parseSSR(ssrContext) : Cookies;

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
