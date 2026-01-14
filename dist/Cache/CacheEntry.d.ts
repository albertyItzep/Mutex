export type CacheEntry = {
    key: string;
    value: string;
    sourceLang: string;
    targetLang: string;
    createdAt: number;
    expiresAt: number;
};
