import { CacheMode } from "../MutexConfig/CacheMode.js";
import { LocalStorageCacheStore } from "./LocalStorageCacheStore.js";
import { MemoryCacheStore } from "./MemoryCacheStore.js";
export class CacheManager {
    constructor(cacheMode, defaultLang, ttlSeconds) {
        this.ttlSeconds = ttlSeconds;
        const prefix = `mutex:v1:${defaultLang}:`;
        if (!ttlSeconds || ttlSeconds <= 0 || cacheMode === CacheMode.DISABLE) {
            this.store = null;
            return;
        }
        this.store =
            cacheMode === CacheMode.LOCAL_STORAGE
                ? new LocalStorageCacheStore(prefix)
                : new MemoryCacheStore();
    }
    set(key, value, sourceLang, targetLang) {
        if (!this.store)
            return;
        const now = Date.now();
        this.store.set({
            key,
            value,
            sourceLang,
            targetLang,
            createdAt: now,
            expiresAt: now + this.ttlSeconds * 1000,
        });
        console.log(this.store);
    }
    get(key) {
        if (!this.store)
            return null;
        const entry = this.store.get(key);
        if (!entry)
            return null;
        if (Date.now() > entry.expiresAt) {
            this.store.remove(key);
            return null;
        }
        return entry;
    }
    has(key) {
        return this.get(key) !== null;
    }
}
