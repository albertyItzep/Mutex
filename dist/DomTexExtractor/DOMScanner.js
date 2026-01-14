import { TranslatableNode } from "./TranslatableNode.js";
export class DOMScanner {
    constructor(attributeName) {
        this.attributeName = attributeName;
        this.excludedTags = ["SCRIPT", "STYLE", "NOSCRIPT", "CODE", "PRE", "INPUT", "TEXTAREA"];
    }
    scan() {
        const selector = `[${this.attributeName}]`;
        const elements = Array.from(document.querySelectorAll(selector));
        const nodes = [];
        for (const el of elements) {
            if (!(el instanceof HTMLElement))
                continue;
            if (this.excludedTags.includes(el.tagName))
                continue;
            const storedOriginal = el.getAttribute("data-mutex-original");
            const currentText = (el.textContent ?? "").trim();
            const original = (storedOriginal ?? currentText).trim();
            if (!original)
                continue;
            if (!storedOriginal) {
                el.setAttribute("data-mutex-original", original);
            }
            nodes.push(new TranslatableNode(el, original));
        }
        return nodes;
    }
}
