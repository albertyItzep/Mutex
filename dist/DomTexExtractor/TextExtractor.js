import { TranslatableNode } from "./TranslatableNode.js";
export class TextExtractor {
    normalizeText(s) {
        return s.replace(/\s+/g, " ").trim();
    }
    extract(node) {
        return this.normalizeText(node.originalText);
    }
}
