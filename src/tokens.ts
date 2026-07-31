/**
 * Most Studio Brand Tokens
 * Reusable constants for colors, gradients, typography, and site metadata.
 */

export const MOST_TOKENS = {
  brand: {
    name: 'Most Studio',
    url: 'https://moststudio.pro',
  },
  colors: {
    gradient: {
      orange: '#FF9302',
      pink: '#F44075',
      purple: '#616AEC',
      teal: '#32A1AB',
      cssLinear: 'linear-gradient(135deg, #FF9302 0%, #F44075 28%, #616AEC 70%, #32A1AB 100%)',
    },
    dark: {
      background: '#0D0D11',
      card: '#16161E',
      text: '#FFFFFF',
      textMuted: '#94A3B8',
    },
    light: {
      background: '#FFFFFF',
      card: '#F8FAFC',
      text: '#0F172A',
      textMuted: '#475569',
    },
  },
  typography: {
    fontFamily: "'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    googleFontUrl: 'https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap',
  },
} as const;

export type MostTokens = typeof MOST_TOKENS;
