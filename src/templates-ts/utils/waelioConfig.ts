import { uStore } from "@waelio/utils";
import clientConfig from "../../config/client";
import devConfig from "../../config/dev";
import prodConfig from "../../config/prod";
import serverConfig from "../../config/server";

type ConfigRecord = Record<string, unknown>;

function isPlainObject(value: unknown): value is ConfigRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function deepMerge(target: ConfigRecord, ...sources: ConfigRecord[]): ConfigRecord {
  const result: ConfigRecord = { ...target };

  for (const source of sources) {
    if (!isPlainObject(source)) continue;
    for (const [key, value] of Object.entries(source)) {
      if (isPlainObject(value) && isPlainObject(result[key])) {
        result[key] = deepMerge(result[key] as ConfigRecord, value);
      } else if (value !== undefined) {
        result[key] = value;
      }
    }
  }

  return result;
}

class WaelioConfig {
  private readonly _store: ConfigRecord;
  private readonly _storage = uStore.local;

  constructor() {
    const isServer = Boolean(import.meta.env?.SSR);
    const isProd = Boolean(import.meta.env?.PROD);

    const client = isPlainObject(clientConfig) ? clientConfig : {};
    const server = isServer && isPlainObject(serverConfig) ? serverConfig : {};
    const overrides = isProd
      ? isPlainObject(prodConfig)
        ? prodConfig
        : {}
      : isPlainObject(devConfig)
        ? devConfig
        : {};

    this._store = deepMerge({}, client, server, overrides, {
      client,
      server,
      overrides,
    });
  }

  get<T = unknown>(key: string, fallback?: T): T {
    if (!key) return fallback as T;

    const segments = key.split(":");
    let current: unknown = this._store;

    for (const segment of segments) {
      if (!isPlainObject(current) || !(segment in current)) {
        return fallback as T;
      }
      current = current[segment];
    }

    return (current === undefined ? fallback : current) as T;
  }

  set(key: string, value: unknown): void {
    const segments = key.split(":");
    let current: ConfigRecord = this._store;

    segments.forEach((segment, index) => {
      if (index === segments.length - 1) {
        current[segment] = value;
        return;
      }
      if (!isPlainObject(current[segment])) {
        current[segment] = {};
      }
      current = current[segment] as ConfigRecord;
    });
  }

  has(key: string): boolean {
    return this.get(key) !== undefined;
  }

  getAll(): ConfigRecord {
    return this._store;
  }

  getItem<T = unknown>(key: string): T | undefined {
    return this._store[key] as T | undefined;
  }

  storage() {
    return this._storage;
  }
}

export const waelioConfig = new WaelioConfig();
export default waelioConfig;
