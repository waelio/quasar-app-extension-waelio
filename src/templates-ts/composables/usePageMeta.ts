import { type MaybeRefOrGetter, toValue } from "vue";
import { useMeta } from "quasar";
import { waelioConfig } from "src/utils/waelioConfig";

export interface PageMetaInput {
  title?: string;
  description?: string;
  url?: string;
  image?: string;
}

export function usePageMeta(input?: MaybeRefOrGetter<PageMetaInput>) {
  useMeta(() => {
    const data = toValue(input) || {};
    const businessName = waelioConfig.get<string>(
      "app:businessName",
      "My Waelio App",
    );
    const title = data.title ? `${businessName} | ${data.title}` : businessName;
    const description =
      data.description ||
      waelioConfig.get<string>("app:businessDescription", "");
    const url =
      data.url || waelioConfig.get<string>("app:businessUrl", "");
    const image =
      data.image || waelioConfig.get<string>("app:businessImage", "");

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
