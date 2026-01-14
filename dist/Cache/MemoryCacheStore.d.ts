import type { CacheEntry } from "./CacheEntry.js";
import type { CacheStore } from "./CacheStore.js";
export declare class MemoryCacheStore implements CacheStore {
    private map;
    get(key: string): CacheEntry | null;
    set(entry: CacheEntry): void;
    remove(key: string): void;
}
