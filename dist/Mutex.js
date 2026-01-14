import { TranslationOrchestrator } from "./TraslationOrchestrator.js";
export class Mutex {
    constructor(config) {
        this.config = config;
        this.orchestrator = new TranslationOrchestrator(config);
    }
    async translate(targetLang) {
        await this.orchestrator.translatePage(targetLang);
    }
}
