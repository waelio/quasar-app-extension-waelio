import { uStore } from "@waelio/utils";
import clientConfig from "../../config/client";
import devConfig from "../../config/dev";
import prodConfig from "../../config/prod";
import serverConfig from "../../config/server";

function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function deepMerge(target, ...sources) {
  const result = { ...target };

  for (const source of sources) {
    if (!isPlainObject(source)) continue;
    for (const [key, value] of Object.entries(source)) {
      if (isPlainObject(value) && isPlainObject(result[key])) {
        result[key] = deepMerge(result[key], value);
      } else if (value !== undefined) {
        result[key] = value;
      }
    }
  }

  return result;
}

class WaelioConfig {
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

    this._storage = uStore.local;
    this._store = deepMerge({}, client, server, overrides, {
      client,
      server,
      overrides,
    });
  }

  get(key, fallback) {
    if (!key) return fallback;

    const segments = key.split(":");
    let current = this._store;

    for (const segment of segments) {
      if (!isPlainObject(current) || !(segment in current)) {
        return fallback;
      }
      current = current[segment];
    }

    return current === undefined ? fallback : current;
  }

  set(key, value) {
    const segments = key.split(":");
    let current = this._store;

    segments.forEach((segment, index) => {
      if (index === segments.length - 1) {
        current[segment] = value;
        return;
      }
      if (!isPlainObject(current[segment])) {
        current[segment] = {};
      }
      current = current[segment];
    });
  }

  has(key) {
    return this.get(key) !== undefined;
  }

  getAll() {
    return this._store;
  }

  getItem(key) {
    return this._store[key];
  }

  storage() {
    return this._storage;
  }
}

export const waelioConfig = new WaelioConfig();
export default waelioConfig;
