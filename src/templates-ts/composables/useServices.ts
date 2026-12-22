import { ref } from "vue";

export interface ServiceItem {
  name: string;
  description: string;
  icon: string;
  image?: string;
}

export interface ProductItem {
  id: string;
  name: string;
  details: string;
  price: string;
  badge?: string;
  image?: string;
}

const SERVICES: ServiceItem[] = [
  { name: "Branding", description: "BrandingDesc", icon: "palette" },
  { name: "Marketing", description: "MarketingDesc", icon: "campaign" },
  { name: "SEO", description: "SEODesc", icon: "travel_explore" },
  { name: "Advertisement", description: "AdvertisementDesc", icon: "ads_click" },
  { name: "Development", description: "DevelopmentDesc", icon: "code" },
  { name: "Traffic", description: "TrafficDesc", icon: "trending_up" },
];

const PRODUCTS: ProductItem[] = [
  {
    id: "starter-kit",
    name: "Starter Platform",
    details: "Production-ready Quasar + Vue 3 foundation with i18n, RTL, and offline-first storage.",
    price: "Open Source",
    badge: "MIT",
  },
  {
    id: "local-first",
    name: "Local-First Data Layer",
    details: "Reactive local persistence and edge synchronization powered by the @waelio ecosystem.",
    price: "Modular",
    badge: "@waelio",
  },
];

export function useServices() {
  const services = ref<ServiceItem[]>(SERVICES);
  const products = ref<ProductItem[]>(PRODUCTS);

  return {
    services,
    products,
  };
}
