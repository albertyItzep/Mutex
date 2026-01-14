export declare class CacheKeyFactory {
    normalizeText(s: string): string;
    fnv1a(str: string): string;
    build(text: string, source: string, target: string): string;
}
