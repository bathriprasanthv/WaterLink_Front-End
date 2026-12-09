/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          50: 'rgb(var(--color-navy-50) / <alpha-value>)',
          100: 'rgb(var(--color-navy-100) / <alpha-value>)',
          200: 'rgb(var(--color-navy-200) / <alpha-value>)',
          300: 'rgb(var(--color-navy-300) / <alpha-value>)',
          400: 'rgb(var(--color-navy-400) / <alpha-value>)',
          500: 'rgb(var(--color-navy-500) / <alpha-value>)',
          600: 'rgb(var(--color-navy-600) / <alpha-value>)',
          700: 'rgb(var(--color-navy-700) / <alpha-value>)',
          800: 'rgb(var(--color-navy-800) / <alpha-value>)',
          900: 'rgb(var(--color-navy-900) / <alpha-value>)',
          950: 'rgb(var(--color-navy-950) / <alpha-value>)',
        },
        aqua: {
          50: 'rgb(var(--color-aqua-50) / <alpha-value>)',
          100: 'rgb(var(--color-aqua-100) / <alpha-value>)',
          200: 'rgb(var(--color-aqua-200) / <alpha-value>)',
          300: 'rgb(var(--color-aqua-300) / <alpha-value>)',
          400: 'rgb(var(--color-aqua-400) / <alpha-value>)',
          500: 'rgb(var(--color-aqua-500) / <alpha-value>)',
          600: 'rgb(var(--color-aqua-600) / <alpha-value>)',
          700: 'rgb(var(--color-aqua-700) / <alpha-value>)',
          800: 'rgb(var(--color-aqua-800) / <alpha-value>)',
          900: 'rgb(var(--color-aqua-900) / <alpha-value>)',
        },
        amber: {
          50: 'rgb(var(--color-amber-50) / <alpha-value>)',
          100: 'rgb(var(--color-amber-100) / <alpha-value>)',
          200: 'rgb(var(--color-amber-200) / <alpha-value>)',
          500: 'rgb(var(--color-amber-500) / <alpha-value>)',
          600: 'rgb(var(--color-amber-600) / <alpha-value>)',
          700: 'rgb(var(--color-amber-700) / <alpha-value>)',
        },
        surface: {
          DEFAULT: 'rgb(var(--color-surface) / <alpha-value>)',
          card: 'rgb(var(--color-surface-card) / <alpha-value>)',
          muted: 'rgb(var(--color-surface-muted) / <alpha-value>)',
          border: 'rgb(var(--color-border) / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'rgb(var(--color-ink) / <alpha-value>)',
          secondary: 'rgb(var(--color-ink-secondary) / <alpha-value>)',
          muted: 'rgb(var(--color-ink-muted) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '12px',
        panel: '20px',
      },
      boxShadow: {
        soft: '0 2px 10px -2px rgba(10, 37, 64, 0.06), 0 1px 4px -1px rgba(10, 37, 64, 0.04)',
        elevated: '0 10px 30px -6px rgba(10, 37, 64, 0.10), 0 4px 12px -4px rgba(10, 37, 64, 0.05)',
        glow: '0 0 0 3px rgba(14, 165, 164, 0.22)',
      },
      transitionDuration: {
        fast: '150ms',
        normal: '200ms',
        smooth: '250ms',
      },
    },
  },
  plugins: [],
};
