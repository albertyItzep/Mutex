import type { MutexConfig } from "./MutexConfig/MutexConfig.js";
import { type MutexStatus } from "./ErrorCode/ErrorHandler.js";
export declare class TranslationOrchestrator {
    private config;
    private scanner;
    private extractor;
    private keyFactory;
    private cache;
    private api;
    private errorHandler;
    constructor(config: MutexConfig);
    translatePage(targetLang: string): Promise<MutexStatus>;
}
