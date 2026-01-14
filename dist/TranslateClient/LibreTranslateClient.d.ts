import type { TranslationRequest } from "./TranslationRequest.js";
import type { TranslationResponse } from "./TranslationResponse.js";
export declare class LibreTranslateClient {
    private baseURL;
    constructor(baseURL: string);
    translate(req: TranslationRequest): Promise<TranslationResponse>;
}
