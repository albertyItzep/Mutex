export class CacheKeyFactory {
    normalizeText(s) {
        return s.replace(/\s+/g, " ").trim();
    }
    fnv1a(str) {
        let hash = 0x811c9dc5;
        for (let i = 0; i < str.length; i++) {
            hash ^= str.charCodeAt(i);
            hash = Math.imul(hash, 0x01000193);
        }
        return (hash >>> 0).toString(36);
    }
    build(text, source, target) {
        const base = `${source}|${target}|${this.normalizeText(text)}`;
        return this.fnv1a(base);
    }
}
