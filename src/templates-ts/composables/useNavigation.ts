import { computed } from "vue";

export interface NavigationLink {
  title: string;
  caption: string;
  icon: string;
  name: string;
  link: string;
  order: number;
  separator?: boolean;
  disabled?: boolean;
}

const MAIN_LINKS: readonly NavigationLink[] = [
  {
    title: "navigation.ServicesPageTitle",
    caption: "navigation.ServicesPageCaption",
    icon: "category",
    name: "services",
    link: "/services",
    order: 1,
  },
  {
    title: "navigation.ProductsPageTitle",
    caption: "navigation.ProductsPageCaption",
    icon: "inventory_2",
    name: "products",
    link: "/products",
    order: 2,
  },
  {
    title: "navigation.AboutPageTitle",
    caption: "navigation.AboutPageCaption",
    icon: "store",
    name: "about",
    link: "/about",
    order: 3,
  },
  {
    title: "navigation.ContactPageTitle",
    caption: "navigation.ContactPageCaption",
    icon: "contact_mail",
    name: "contact",
    link: "/contact",
    order: 4,
  },
];

const FOOTER_LINKS: readonly NavigationLink[] = [
  {
    title: "navigation.TermsPageTitle",
    caption: "navigation.TermsPageCaption",
    icon: "description",
    name: "terms",
    link: "/terms",
    order: 1,
  },
  {
    title: "navigation.PrivacyPageTitle",
    caption: "navigation.PrivacyPageCaption",
    icon: "policy",
    name: "privacy",
    link: "/privacy",
    order: 2,
  },
  {
    title: "navigation.SettingsPageTitle",
    caption: "navigation.SettingsPageCaption",
    icon: "settings",
    name: "settings",
    link: "/settings",
    order: 3,
  },
];

export function useNavigation() {
  const mainLinks = computed(() =>
    MAIN_LINKS.filter((item) => !item.disabled).sort(
      (a, b) => a.order - b.order,
    ),
  );

  const footerLinks = computed(() =>
    FOOTER_LINKS.filter((item) => !item.disabled).sort(
      (a, b) => a.order - b.order,
    ),
  );

  return {
    mainLinks,
    footerLinks,
  };
}
