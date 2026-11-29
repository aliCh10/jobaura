import type {Config} from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: 'var(--canvas)',
        surface: 'var(--surface)',
        surfaceAlt: 'var(--surface-alt)',
        ink: 'var(--ink)',
        inkMuted: 'var(--ink-muted)',
        line: 'var(--line)',
        gold: {
          300: '#f1dc96',
          400: '#e6c65f',
          500: '#d4af37',
          600: '#b8912c'
        },
        primary: {
          50: '#f4f2fb',
          100: '#e7e3f7',
          200: '#cec7ee',
          300: '#a99fe0',
          400: '#7c6ecd',
          500: '#4c3ca6',
          600: '#0e073e',
          700: '#0b0632',
          800: '#080424',
          900: '#050217'
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        arabic: ['var(--font-cairo)', 'var(--font-inter)', 'ui-sans-serif', 'sans-serif']
      },
      boxShadow: {
        soft: '0 18px 45px -24px rgb(14 7 62 / 0.45)',
        glow: '0 24px 60px -28px rgb(212 175 55 / 0.55)'
      },
      keyframes: {
        'slide-down': {
          from: {opacity: '0', transform: 'translateY(-0.5rem)'},
          to: {opacity: '1', transform: 'translateY(0)'}
        },
        'fade-up': {
          from: {opacity: '0', transform: 'translateY(12px)'},
          to: {opacity: '1', transform: 'translateY(0)'}
        },
        float: {
          '0%, 100%': {transform: 'translateY(0)'},
          '50%': {transform: 'translateY(-12px)'}
        }
      },
      animation: {
        'slide-down': 'slide-down 180ms ease-out',
        'fade-up': 'fade-up 500ms ease-out both',
        float: 'float 8s ease-in-out infinite'
      }
    }
  },
  plugins: []
};

export default config;
