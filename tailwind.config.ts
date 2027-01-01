import type { Config } from 'tailwindcss';

// Renkler src/app/globals.css içindeki CSS değişkenlerinden gelir.
// Değerleri sadece orada değiştirin; bileşenlerde hex kodu kullanmayın.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { 950: token('navy-950'), 900: token('navy-900'), 800: token('navy-800'), 700: token('navy-700') },
        gold: { 300: token('gold-300'), 400: token('gold-400'), 700: token('gold-700') },
        cream: token('cream-200'),
        paper: token('paper'),
        mist: { 100: token('mist-100'), 300: token('mist-300') },
        ink: { DEFAULT: token('ink'), muted: token('ink-muted') },
        sage: { 500: token('green-500'), 700: token('green-700') },
        danger: token('danger'),
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      borderRadius: { control: '6px', panel: '10px' },
      boxShadow: {
        panel: '0 1px 2px rgb(21 30 43 / 0.06), 0 6px 20px rgb(21 30 43 / 0.06)',
      },
      maxWidth: { page: '72rem', prose: '42rem' },
      keyframes: {
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(8px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        'drop-in': { '0%': { opacity: '0', transform: 'translateY(-6px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
      animation: {
        'fade-up': 'fade-up 0.35s ease-out both',
        'drop-in': 'drop-in 0.18s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
