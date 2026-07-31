declare class MostBrandLogo extends HTMLElement {
    static get observedAttributes(): string[];
    private root;
    constructor();
    connectedCallback(): void;
    attributeChangedCallback(name: string, oldValue: string, newValue: string): void;
    get variant(): 'full' | 'icon' | 'wordmark' | 'original';
    get theme(): 'gradient' | 'dark' | 'light';
    get size(): number;
    private render;
}

declare class MostBuiltBy extends HTMLElement {
    static get observedAttributes(): string[];
    private root;
    constructor();
    connectedCallback(): void;
    attributeChangedCallback(name: string, oldValue: string, newValue: string): void;
    get variant(): 'with-logo' | 'stacked' | 'stacked-icon' | 'badge' | 'text' | 'animated';
    get theme(): 'dark' | 'light' | 'gradient';
    get size(): number;
    private render;
}

/**
 * Most Studio Brand Tokens
 * Reusable constants for colors, gradients, typography, and site metadata.
 */
declare const MOST_TOKENS: {
    readonly brand: {
        readonly name: "Most Studio";
        readonly url: "https://moststudio.pro";
    };
    readonly colors: {
        readonly gradient: {
            readonly orange: "#FF9302";
            readonly pink: "#F44075";
            readonly purple: "#616AEC";
            readonly teal: "#32A1AB";
            readonly cssLinear: "linear-gradient(135deg, #FF9302 0%, #F44075 28%, #616AEC 70%, #32A1AB 100%)";
        };
        readonly dark: {
            readonly background: "#0D0D11";
            readonly card: "#16161E";
            readonly text: "#FFFFFF";
            readonly textMuted: "#94A3B8";
        };
        readonly light: {
            readonly background: "#FFFFFF";
            readonly card: "#F8FAFC";
            readonly text: "#0F172A";
            readonly textMuted: "#475569";
        };
    };
    readonly typography: {
        readonly fontFamily: "'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
        readonly googleFontUrl: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap";
    };
};

export { MOST_TOKENS, MostBrandLogo, MostBuiltBy };
