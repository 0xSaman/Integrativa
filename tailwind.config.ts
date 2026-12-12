import type { Config } from 'tailwindcss'

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        creme: '#F7F3EC',
        areia: '#EDE5D8',
        salvia: { 50: '#F1F4EF', 100: '#DFE7DA', 300: '#A9BCA0', 500: '#6F8A64', 700: '#4A6141', 900: '#25331F' },
        terra: { 300: '#E2B49A', 500: '#C07A55', 700: '#8F5236' },
        tinta: '#1F2A1B',
      },
      fontFamily: {
        serif: ['"Fraunces Variable"', 'Georgia', 'serif'],
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
