import { CacheMode } from "../MutexConfig/CacheMode.js";
import type { CacheEntry } from "./CacheEntry.js";
export declare class CacheManager {
    private ttlSeconds;
    private store;
    constructor(cacheMode: CacheMode, defaultLang: string, ttlSeconds: number);
    set(key: string, value: string, sourceLang: string, targetLang: string): void;
    get(key: string): CacheEntry | null;
    has(key: string): boolean;
}
