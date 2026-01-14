export class LocalStorageCacheStore {
    constructor(prefix) {
        this.prefix = prefix;
    }
    get(key) {
        try {
            const raw = localStorage.getItem(this.prefix + key);
            return raw ? JSON.parse(raw) : null;
        }
        catch {
            return null;
        }
    }
    set(entry) {
        try {
            localStorage.setItem(this.prefix + entry.key, JSON.stringify(entry));
        }
        catch {
        }
    }
    remove(key) {
        try {
            localStorage.removeItem(this.prefix + key);
        }
        catch { }
    }
}
