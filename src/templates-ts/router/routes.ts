import type { RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    component: () => import("@/layouts/MainLayout.vue"),
    children: [
      { path: "", name: "home", component: () => import("@/pages/Index.vue") },
      {
        path: "services",
        name: "services",
        component: () => import("@/pages/Services.vue"),
      },
      {
        path: "products",
        name: "products",
        component: () => import("@/pages/Products.vue"),
      },
      {
        path: "about",
        name: "about",
        component: () => import("@/pages/AboutUs.vue"),
      },
      {
        path: "contact",
        name: "contact",
        component: () => import("@/pages/ContactUs.vue"),
      },
      {
        path: "settings",
        name: "settings",
        component: () => import("@/pages/Settings.vue"),
      },
      {
        path: "privacy",
        name: "privacy",
        component: () => import("@/pages/Privacy.vue"),
      },
      {
        path: "terms",
        name: "terms",
        component: () => import("@/pages/Terms.vue"),
      },
    ],
  },
  {
    path: "/:catchAll(.*)*",
    component: () => import("@/pages/Error404.vue"),
  },
];

export default routes;
