import { onMounted, onUnmounted, ref } from "vue";
import { db } from "src/boot/realdb";

export function useRealDBCollection(collectionName, queryOptions) {
  const collection = db.collection(collectionName);
  const items = ref([]);
  const loading = ref(false);
  const error = ref(null);

  let subscription = null;

  async function refresh() {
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

  async function insert(data) {
    return collection.insert(data);
  }

  async function update(id, patch) {
    return collection.update(id, patch);
  }

  async function remove(id) {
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
