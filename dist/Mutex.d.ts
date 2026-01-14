import type { MutexConfig } from "./MutexConfig/MutexConfig.js";
export declare class Mutex {
    private config;
    private orchestrator;
    constructor(config: MutexConfig);
    translate(targetLang: string): Promise<void>;
}
