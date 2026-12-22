import { onMounted, onUnmounted, ref } from "vue";
import type { Document, QueryOptions, Subscription } from "@waelio/realdb";
import { db } from "src/boot/realdb";

export function useRealDBCollection<T extends Record<string, unknown>>(
  collectionName: string,
  queryOptions?: QueryOptions<T>,
) {
  const collection = db.collection<T>(collectionName);
  const items = ref<Document<T>[]>([]);
  const loading = ref(false);
  const error = ref<Error | null>(null);

  let subscription: Subscription | null = null;

  async function refresh(): Promise<void> {
    loading.value = true;
    error.value = null;
    try {
      items.value = await collection.find(queryOptions);
    } catch (err) {
      error.value = err instanceof Error ? err : new Error(String(err));
    } finally {
      loading.value = false;
    }
  }

  async function insert(data: T): Promise<Document<T>> {
    return collection.insert(data);
  }

  async function update(
    id: string,
    patch: Partial<T>,
  ): Promise<Document<T> | null> {
    return collection.update(id, patch);
  }

  async function remove(id: string): Promise<boolean> {
    return collection.delete(id);
  }

  onMounted(async () => {
    await refresh();
    subscription = collection.subscribe(() => {
      void refresh();
    });
  });

  onUnmounted(() => {
    subscription?.unsubscribe();
    subscription = null;
  });

  return {
    db,
    collection,
    items,
    loading,
    error,
    refresh,
    insert,
    update,
    remove,
  };
}
