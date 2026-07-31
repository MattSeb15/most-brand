import { getMostLogoSvg } from './svg-data';

export class MostBrandLogo extends HTMLElement {
  static get observedAttributes() {
    return ['variant', 'theme', 'size'];
  }

  private root: ShadowRoot;

  constructor() {
    super();
    this.root = this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    if (oldValue !== newValue) {
      this.render();
    }
  }

  get variant(): 'full' | 'icon' | 'wordmark' | 'original' {
    const val = this.getAttribute('variant');
    if (val === 'icon' || val === 'wordmark' || val === 'original') return val;
    return 'full';
  }

  get theme(): 'gradient' | 'dark' | 'light' {
    const val = this.getAttribute('theme');
    if (val === 'dark' || val === 'light') return val;
    return 'gradient';
  }

  get size(): number {
    const val = this.getAttribute('size');
    const parsed = val ? parseInt(val, 10) : NaN;
    return !isNaN(parsed) && parsed > 0 ? parsed : 32;
  }

  private render() {
    const { variant, theme, size } = this;
    
    // Calculate font size & spacing
    const fontSize = Math.round(size * 0.68);
    const gap = Math.round(size * 0.28);

    const isOriginal = variant === 'original';
    const isWordmark = variant === 'wordmark';
    const isIconOnly = variant === 'icon';

    // SVG icon using the user's exact SVG logo
    const iconHtml = getMostLogoSvg(size);

    // Determine text style class/color
    let textStyleCss = '';
    let textClass = 'logo-wordmark';

    if (theme === 'gradient' || isOriginal) {
      textClass += ' gradient-text';
    } else if (theme === 'light') {
      textStyleCss = 'color: #0F172A;';
    } else {
      textStyleCss = 'color: #FFFFFF;';
    }

    this.root.innerHTML = `
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@700&display=swap');
        
        :host {
          display: inline-flex;
          align-items: center;
          vertical-align: middle;
          font-family: 'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          user-select: none;
        }
        
        .logo-container {
          display: inline-flex;
          align-items: center;
          gap: ${gap}px;
          line-height: 1;
          text-decoration: none;
        }

        .logo-icon {
          display: block;
          flex-shrink: 0;
          height: ${size}px;
          width: ${size}px;
          object-fit: contain;
        }

        .logo-wordmark {
          font-size: ${fontSize}px;
          font-weight: 700;
          font-family: 'Outfit', sans-serif;
          letter-spacing: -0.02em;
          white-space: nowrap;
          ${textStyleCss}
        }

        /* Original Animated Gradient Text from Most Studio */
        .gradient-text {
          background: linear-gradient(to right, #3b82f6, #8b5cf6, #ec4899);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: gradient 8s linear infinite;
          background-size: 200% auto;
        }

        @keyframes gradient {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      </style>
      <div class="logo-container" role="img" aria-label="Most Studio">
        ${!isWordmark ? iconHtml : ''}
        ${!isIconOnly ? `<div class="${textClass}">Most Studio</div>` : ''}
      </div>
    `;
  }
}

if (typeof window !== 'undefined' && !customElements.get('most-brand-logo')) {
  customElements.define('most-brand-logo', MostBrandLogo);
}
