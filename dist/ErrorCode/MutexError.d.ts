import { ErrorCode } from "./ErrorCode.js";
export declare class MutexError extends Error {
    code: ErrorCode;
    details?: string;
    constructor(code: ErrorCode, message: string, details?: string);
}
