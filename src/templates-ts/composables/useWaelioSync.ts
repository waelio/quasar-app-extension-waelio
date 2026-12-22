import { computed, ref } from "vue";
import type {
  CreateItemInput,
  SyncClient,
  SyncItem,
  UpdateItemInput,
} from "@waelio/sync";
import { createSyncClient, sync as defaultSyncClient } from "src/boot/sync";

export function useWaelioSync(baseUrl?: string, token?: string) {
  const client: SyncClient | null = baseUrl
    ? createSyncClient({ baseUrl, ...(token ? { token } : {}) })
    : defaultSyncClient;

  const isConfigured = computed(() => client !== null);
  const items = ref<SyncItem[]>([]);
  const loading = ref(false);
  const error = ref<Error | null>(null);

  function requireClient(): SyncClient {
    if (!client) {
      throw new Error(
        "[waelio/sync] SyncClient is not configured. Set VITE_WAELIO_SYNC_URL or config/client.js -> sync.baseUrl.",
      );
    }
    return client;
  }

  async function refresh(): Promise<void> {
    if (!client) return;
    loading.value = true;
    error.value = null;
    try {
      const result = await client.list();
      items.value = result.items;
    } catch (err) {
      error.value = err instanceof Error ? err : new Error(String(err));
    } finally {
      loading.value = false;
    }
  }

  async function create(input: CreateItemInput): Promise<SyncItem> {
    const created = await requireClient().create(input);
    items.value = [created, ...items.value];
    return created;
  }

  async function update(id: string, input: UpdateItemInput): Promise<SyncItem> {
    const updated = await requireClient().update(id, input);
    items.value = items.value.map((item) => (item.id === id ? updated : item));
    return updated;
  }

  async function remove(id: string): Promise<void> {
    await requireClient().delete(id);
    items.value = items.value.filter((item) => item.id !== id);
  }

  async function ping(): Promise<boolean> {
    return client ? client.ping() : false;
  }

  return {
    client,
    isConfigured,
    items,
    loading,
    error,
    refresh,
    create,
    update,
    remove,
    ping,
  };
}
