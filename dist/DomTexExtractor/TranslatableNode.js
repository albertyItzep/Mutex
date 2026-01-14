export class TranslatableNode {
    constructor(element, originalText) {
        this.element = element;
        this.originalText = originalText;
    }
    setTranslatedText(text) {
        this.element.textContent = text;
    }
    reset() {
        this.element.textContent = this.originalText;
    }
}
