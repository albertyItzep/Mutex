import type { CacheEntry } from "./CacheEntry.js";
export interface CacheStore {
    get(key: string): CacheEntry | null;
    set(entry: CacheEntry): void;
    remove(key: string): void;
}
