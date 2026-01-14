export class MemoryCacheStore {
    constructor() {
        this.map = new Map();
    }
    get(key) { return this.map.get(key) ?? null; }
    set(entry) { this.map.set(entry.key, entry); }
    remove(key) { this.map.delete(key); }
}
