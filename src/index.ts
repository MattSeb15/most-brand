import { MostBrandLogo } from './logo';
import { MostBuiltBy } from './built-by';
import { MOST_TOKENS } from './tokens';

// Auto-register components if in browser environment
if (typeof window !== 'undefined') {
  if (!customElements.get('most-brand-logo')) {
    customElements.define('most-brand-logo', MostBrandLogo);
  }
  if (!customElements.get('most-built-by')) {
    customElements.define('most-built-by', MostBuiltBy);
  }
}

export { MostBrandLogo, MostBuiltBy, MOST_TOKENS };
