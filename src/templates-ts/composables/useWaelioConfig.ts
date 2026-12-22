import { computed } from "vue";
import { uStore } from "@waelio/utils";
import { note } from "@waelio/utils/note";
import { waelioConfig } from "src/utils/waelioConfig";

export function useWaelioConfig() {
  const businessName = computed(() =>
    waelioConfig.get<string>("app:businessName", "My Waelio App"),
  );
  const businessDomain = computed(() =>
    waelioConfig.get<string>("app:businessDomain", "example.com"),
  );
  const businessUrl = computed(() =>
    waelioConfig.get<string>(
      "app:businessUrl",
      `https://${businessDomain.value}`,
    ),
  );
  const businessEmail = computed(() =>
    waelioConfig.get<string>(
      "app:businessEmail",
      `hello@${businessDomain.value}`,
    ),
  );
  const businessDescription = computed(() =>
    waelioConfig.get<string>("app:businessDescription", ""),
  );
  const businessImage = computed(() =>
    waelioConfig.get<string>("app:businessImage", ""),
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
