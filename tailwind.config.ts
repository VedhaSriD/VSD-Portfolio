import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary:  '#08080F',
          surface:  '#0F0F1A',
          surface2: '#161625',
          card:     '#0F0F1A',
        },
        accent: {
          coral:  '#FF6B6B',
          amber:  '#FF8E53',
          muted:  'rgba(255,107,107,0.15)',
        },
        text: {
          primary:   '#F0F0F0',
          secondary: '#6B7280',
          muted:     '#3F3F46',
        },
      },
      fontFamily: {
        sans:    ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'gradient-coral': 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
        'gradient-grid':  'linear-gradient(rgba(255,107,107,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,107,0.03) 1px, transparent 1px)',
      },
      boxShadow: {
        'glow-coral': '0 0 24px rgba(255,107,107,0.18), 0 0 64px rgba(255,107,107,0.06)',
        'card':       '0 4px 24px rgba(0,0,0,0.5)',
        'card-hover': '0 8px 48px rgba(0,0,0,0.7), 0 0 32px rgba(255,107,107,0.08)',
      },
    },
  },
  plugins: [],
};

export default config;
