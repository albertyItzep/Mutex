import { MutexError } from "./MutexError.js";
export type MutexStatus = {
    ok: true;
    translated: number;
    skipped: number;
} | {
    ok: false;
    translated: number;
    skipped: number;
    error: MutexError;
};
export declare class ErrorHandler {
    handle(err: any): MutexError;
    report(status: MutexStatus): void;
}
