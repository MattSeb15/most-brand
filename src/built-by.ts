import { getMostLogoSvg } from './svg-data';

export class MostBuiltBy extends HTMLElement {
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

  get variant(): 'with-logo' | 'stacked' | 'stacked-icon' | 'badge' | 'text' | 'animated' {
    const val = this.getAttribute('variant');
    if (val === 'stacked' || val === 'stacked-icon' || val === 'badge' || val === 'text' || val === 'animated') {
      return val;
    }
    return 'with-logo';
  }

  get theme(): 'dark' | 'light' | 'gradient' {
    const val = this.getAttribute('theme');
    if (val === 'light' || val === 'gradient') return val;
    return 'dark';
  }

  get size(): number {
    const val = this.getAttribute('size');
    const parsed = val ? parseInt(val, 10) : NaN;
    return !isNaN(parsed) && parsed > 0 ? parsed : 14;
  }

  private render() {
    const { variant, theme, size } = this;
    
    // Color tokens with light / dark / gradient theme awareness
    const isLight = theme === 'light';
    const isGradient = theme === 'gradient' || variant === 'animated';

    const defaultTextColor = isLight ? '#475569' : '#94A3B8';
    const defaultHoverColor = isLight ? '#0F172A' : (isGradient ? 'var(--foreground, currentColor)' : '#FFFFFF');
    const brandTextColor = isLight ? '#0F172A' : '#FFFFFF';
    
    const badgeBg = isLight ? '#F1F5F9' : 'rgba(255, 255, 255, 0.05)';
    const badgeBorder = isLight ? '#E2E8F0' : 'rgba(255, 255, 255, 0.1)';
    const badgeHoverBorder = isLight ? '#CBD5E1' : 'rgba(255, 255, 255, 0.25)';

    const logoSize = Math.round(size * 1.35);
    const gap = Math.round(size * 0.45);

    const iconHtml = getMostLogoSvg(logoSize);

    // Determine layout structure
    let contentHtml = '';
    let layoutCss = '';

    const brandClass = isGradient ? 'brand-name gradient-text' : 'brand-name';

    if (variant === 'stacked') {
      layoutCss = `
        .built-by-container {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          text-align: center;
        }
        .stacked-subtext {
          font-size: ${Math.round(size * 0.85)}px;
          color: var(--most-built-by-color, ${defaultTextColor});
          text-transform: uppercase;
          letter-spacing: 0.08em;
          font-weight: 600;
          transition: color 0.2s ease;
        }
        .built-by-link:hover .stacked-subtext {
          color: var(--most-built-by-hover-color, ${defaultHoverColor});
        }
        .stacked-main {
          display: inline-flex;
          align-items: center;
          gap: ${gap}px;
        }
      `;
      contentHtml = `
        <div class="built-by-container">
          <span class="stacked-subtext">Construido por</span>
          <div class="stacked-main">
            ${iconHtml}
            <span class="${brandClass}">Most Studio</span>
          </div>
        </div>
      `;
    } else if (variant === 'stacked-icon') {
      const bigIcon = getMostLogoSvg(Math.round(size * 2.2));
      layoutCss = `
        .built-by-container {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          text-align: center;
        }
        .stacked-subtext {
          font-size: ${Math.round(size * 0.85)}px;
          color: var(--most-built-by-color, ${defaultTextColor});
          text-transform: uppercase;
          letter-spacing: 0.08em;
          font-weight: 600;
          transition: color 0.2s ease;
        }
        .built-by-link:hover .stacked-subtext {
          color: var(--most-built-by-hover-color, ${defaultHoverColor});
        }
      `;
      contentHtml = `
        <div class="built-by-container">
          <span class="stacked-subtext">Construido por</span>
          ${bigIcon}
        </div>
      `;
    } else if (variant === 'badge') {
      layoutCss = `
        .built-by-link {
          padding: ${Math.round(size * 0.5)}px ${Math.round(size * 0.9)}px;
          background: ${badgeBg};
          border: 1px solid ${badgeBorder};
          border-radius: 9999px;
          backdrop-filter: blur(8px);
        }
        .built-by-link:hover {
          border-color: ${badgeHoverBorder};
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
      `;
      contentHtml = `
        ${iconHtml}
        <span>Construido por <strong class="${brandClass}">Most Studio</strong></span>
      `;
    } else if (variant === 'text') {
      contentHtml = `
        <span>Construido por <strong class="${brandClass}">Most Studio</strong></span>
      `;
    } else {
      contentHtml = `
        ${iconHtml}
        <span>Construido por <strong class="${brandClass}">Most Studio</strong></span>
      `;
    }

    this.root.innerHTML = `
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@500;700&display=swap');

        :host {
          display: inline-flex;
          align-items: center;
          vertical-align: middle;
          font-family: 'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .built-by-link {
          display: inline-flex;
          align-items: center;
          gap: ${gap}px;
          color: var(--most-built-by-color, ${defaultTextColor});
          font-size: ${size}px;
          font-weight: 500;
          text-decoration: none;
          transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
          line-height: 1;
        }

        .built-by-link:hover {
          color: var(--most-built-by-hover-color, ${defaultHoverColor});
          transform: translateY(-1.5px);
        }

        .brand-name {
          font-weight: 700;
          color: ${brandTextColor};
        }

        .logo-icon {
          display: block;
          flex-shrink: 0;
          height: ${logoSize}px;
          width: ${logoSize}px;
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .built-by-link:hover .logo-icon {
          transform: scale(1.14) rotate(5deg);
        }

        /* Gradiente animado signature de Most Studio */
        .gradient-text {
          background: linear-gradient(to right, #3b82f6, #8b5cf6, #ec4899);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent !important;
          animation: gradient 8s linear infinite;
          background-size: 200% auto;
        }

        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        ${layoutCss}
      </style>
      <a
        class="built-by-link"
        href="https://moststudio.pro"
        target="_blank"
        rel="noopener noreferrer"
        title="Visitar Most Studio (moststudio.pro)"
      >
        ${contentHtml}
      </a>
    `;
  }
}

if (typeof window !== 'undefined' && !customElements.get('most-built-by')) {
  customElements.define('most-built-by', MostBuiltBy);
}
