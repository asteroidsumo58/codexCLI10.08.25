/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#05060a',
        ember: '#f97316',
        aura: '#38bdf8',
        sentry: '#ef4444',
        rune: '#c084fc',
        portal: '#facc15',
      },
      boxShadow: {
        glow: '0 0 20px rgba(56, 189, 248, 0.45)',
        pulse: '0 0 24px rgba(250, 204, 21, 0.45)',
      },
      fontFamily: {
        display: ['"Rajdhani"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        pulse: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.08)', opacity: '0.75' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
      },
      animation: {
        pulse: 'pulse 2s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
      gridTemplateColumns: {
        board: 'repeat(7, minmax(0, 1fr))',
      },
    },
  },
  plugins: [],
}

