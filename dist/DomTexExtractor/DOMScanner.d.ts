import { TranslatableNode } from "./TranslatableNode.js";
export declare class DOMScanner {
    attributeName: string;
    private excludedTags;
    constructor(attributeName: string);
    scan(): TranslatableNode[];
}
