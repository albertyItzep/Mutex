const TIMEOUTMS = 3000;
export class LibreTranslateClient {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }
    async translate(req) {
        const controller = new AbortController();
        const t = setTimeout(() => controller.abort(), TIMEOUTMS);
        try {
            const res = await fetch(`${this.baseURL.replace(/\/$/, "")}/translate`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                signal: controller.signal,
                body: JSON.stringify(req),
            });
            const data = await res.json().catch(() => null);
            if (!res.ok) {
                console.log("error");
            }
            if (!data?.translatedText || typeof data.translatedText !== "string") {
                throw new Error("error");
            }
            return { translatedText: data.translatedText };
        }
        catch (e) {
            if (e?.name === "AbortError") {
                throw new Error("error");
            }
            if (e instanceof Error)
                throw e;
            throw new Error("error");
        }
        finally {
            clearTimeout(t);
        }
    }
}
