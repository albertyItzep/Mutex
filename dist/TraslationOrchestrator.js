import { CacheKeyFactory } from "./Cache/CacheKeyFactory.js";
import { CacheManager } from "./Cache/CacheManager.js";
import { DOMScanner } from "./DomTexExtractor/DOMScanner.js";
import { TextExtractor } from "./DomTexExtractor/TextExtractor.js";
import { LibreTranslateClient } from "./TranslateClient/LibreTranslateClient.js";
import { ErrorHandler } from "./ErrorCode/ErrorHandler.js";
export class TranslationOrchestrator {
    constructor(config) {
        this.config = config;
        this.scanner = new DOMScanner(config.attributeName);
        this.extractor = new TextExtractor();
        this.keyFactory = new CacheKeyFactory();
        this.cache = new CacheManager(config.cacheMode, config.defaultLang, config.cacheTtlSeconds);
        this.api = new LibreTranslateClient(this.config.apiURL);
        this.errorHandler = new ErrorHandler();
    }
    async translatePage(targetLang) {
        let translated = 0;
        let skipped = 0;
        try {
            if (!targetLang) {
                const status = { ok: true, translated: 1, skipped: 0 };
                this.errorHandler.report(status);
                return status;
            }
            const nodes = this.scanner.scan();
            if (nodes.length === 0) {
                const status = { ok: true, translated: 1, skipped: 0 };
                this.errorHandler.report(status);
                return status;
            }
            for (const node of nodes) {
                const original = this.extractor.extract(node);
                const key = this.keyFactory.build(original, this.config.defaultLang, targetLang);
                const cached = this.cache.get(key);
                if (cached) {
                    node.setTranslatedText(cached.value);
                    translated++;
                    continue;
                }
                try {
                    const resp = await this.api.translate({
                        q: original,
                        source: this.config.defaultLang,
                        target: targetLang,
                        format: "text",
                    });
                    this.cache.set(key, resp.translatedText, this.config.defaultLang, targetLang);
                    node.setTranslatedText(resp.translatedText);
                    translated++;
                }
                catch (e) {
                    skipped++;
                    const err = this.errorHandler.handle(e);
                    node.element.setAttribute("data-mutex-error", err.code);
                }
            }
            const status = { ok: true, translated, skipped };
            this.errorHandler.report(status);
            return status;
        }
        catch (e) {
            const err = this.errorHandler.handle(e);
            const status = { ok: false, translated, skipped, error: err };
            this.errorHandler.report(status);
            return status;
        }
    }
}
