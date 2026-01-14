import { ErrorCode } from "./ErrorCode.js";
export class MutexError extends Error {
    constructor(code, message, details) {
        super(message);
        this.name = "MutexError";
        this.code = code;
        this.details = details;
    }
}
