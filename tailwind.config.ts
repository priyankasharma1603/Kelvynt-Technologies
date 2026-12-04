import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          citrine: '#D4DF55',
          'citrine-hover': '#C5D13E',
          teal: '#2BBF9A',
          'teal-deep': '#1E9B7B',
          charcoal: '#1A1A1A',
          carbon: '#060807',
          'carbon-soft': '#111413',
          slate: '#8A8F98',
          offwhite: '#F6F7F4',
          cloud: '#F4F6F1',
          surface: '#FFFFFF',
          border: '#E1E5DD',
          'dark-border': '#262B29',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', '-apple-system', 'sans-serif'],
      },
      maxWidth: {
        site: '1440px',
      },
      boxShadow: {
        card: '0 1px 3px rgba(6, 8, 7, 0.05), 0 10px 30px rgba(6, 8, 7, 0.04)',
        'card-hover': '0 6px 18px rgba(6, 8, 7, 0.09), 0 20px 40px rgba(6, 8, 7, 0.06)',
        'glow-citrine': '0 0 28px rgba(212, 223, 85, 0.25)',
        'glow-teal': '0 0 32px rgba(43, 191, 154, 0.22)',
      },
    },
  },
  plugins: [],
};

export default config;
