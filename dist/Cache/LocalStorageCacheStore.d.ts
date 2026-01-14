import type { CacheEntry } from "./CacheEntry.js";
import type { CacheStore } from "./CacheStore.js";
export declare class LocalStorageCacheStore implements CacheStore {
    private prefix;
    constructor(prefix: string);
    get(key: string): CacheEntry | null;
    set(entry: CacheEntry): void;
    remove(key: string): void;
}
