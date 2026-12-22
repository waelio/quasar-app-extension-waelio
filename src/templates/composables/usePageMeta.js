import { toValue } from "vue";
import { useMeta } from "quasar";
import { waelioConfig } from "src/utils/waelioConfig";

export function usePageMeta(input) {
  useMeta(() => {
    const data = toValue(input) || {};
    const businessName = waelioConfig.get("app:businessName", "My Waelio App");
    const title = data.title ? `${businessName} | ${data.title}` : businessName;
    const description =
      data.description || waelioConfig.get("app:businessDescription", "");
    const url = data.url || waelioConfig.get("app:businessUrl", "");
    const image = data.image || waelioConfig.get("app:businessImage", "");

    return {
      title,
      meta: {
        description: { name: "description", content: description },
        ogTitle: { property: "og:title", content: title },
        ogDescription: { property: "og:description", content: description },
        ogType: { property: "og:type", content: "website" },
        ...(url ? { ogUrl: { property: "og:url", content: url } } : {}),
        ...(image ? { ogImage: { property: "og:image", content: image } } : {}),
      },
    };
  });
}
