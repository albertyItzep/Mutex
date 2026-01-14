export declare class TranslatableNode {
    element: HTMLElement;
    originalText: string;
    constructor(element: HTMLElement, originalText: string);
    setTranslatedText(text: string): void;
    reset(): void;
}
