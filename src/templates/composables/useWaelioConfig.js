import { computed } from "vue";
import { uStore } from "@waelio/utils";
import { note } from "@waelio/utils/note";
import { waelioConfig } from "src/utils/waelioConfig";

export function useWaelioConfig() {
  const businessName = computed(() =>
    waelioConfig.get("app:businessName", "My Waelio App"),
  );
  const businessDomain = computed(() =>
    waelioConfig.get("app:businessDomain", "example.com"),
  );
  const businessUrl = computed(() =>
    waelioConfig.get("app:businessUrl", `https://${businessDomain.value}`),
  );
  const businessEmail = computed(() =>
    waelioConfig.get("app:businessEmail", `hello@${businessDomain.value}`),
  );
  const businessDescription = computed(() =>
    waelioConfig.get("app:businessDescription", ""),
  );
  const businessImage = computed(() =>
    waelioConfig.get("app:businessImage", ""),
  );

  const includedTranslations = computed(() => ({
    name: businessName.value,
    url: businessDomain.value,
  }));

  return {
    config: waelioConfig,
    storage: uStore.local,
    uStore,
    note,
    businessName,
    businessDomain,
    businessUrl,
    businessEmail,
    businessDescription,
    businessImage,
    includedTranslations,
  };
}
