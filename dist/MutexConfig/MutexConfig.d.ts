import { CacheMode } from "./CacheMode.js";
export type MutexConfig = {
    attributeName: string;
    defaultLang: string;
    apiURL: string;
    cacheMode: CacheMode;
    cacheTtlSeconds: number;
};
