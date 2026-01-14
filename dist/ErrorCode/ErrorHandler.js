import { ErrorCode } from "./ErrorCode.js";
import { MutexError } from "./MutexError.js";
export class ErrorHandler {
    handle(err) {
        if (err instanceof MutexError)
            return err;
        return new MutexError(ErrorCode.UNKNOWN, "Error desconocido", String(err));
    }
    report(status) {
        if (status.ok) {
            console.log(`[MUTEX] OK translated=${status.translated} skipped=${status.skipped}`);
        }
        else {
            console.warn(`[MUTEX] FAIL translated=${status.translated} skipped=${status.skipped}`, status.error);
        }
    }
}
