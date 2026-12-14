import type { Config } from 'tailwindcss'

// Paleta "manhã na água": azul pastel, verde folha e cobre
export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        creme: '#F4F8F8', // névoa — fundo
        areia: '#E1EBEC', // bordas suaves
        ceu: { 50: '#F0F7FA', 100: '#DCEDF4', 200: '#C3DFEB', 300: '#9FCBDD', 500: '#5E9BB5', 700: '#2F6680' },
        salvia: { 50: '#EEF6F2', 100: '#D9EDE2', 300: '#A9CDB8', 500: '#6FA088', 700: '#3F6F5E', 900: '#1F3D38' },
        terra: { 300: '#E7BFA6', 500: '#B9774F', 700: '#8A5235' }, // cobre
        tinta: '#1C3640',
      },
      fontFamily: {
        serif: ['"Young Serif"', 'Georgia', 'serif'],
        sans: ['"Figtree Variable"', 'system-ui', 'sans-serif'],
        script: ['Allison', 'cursive'],
      },
      keyframes: {
        rise: { from: { opacity: '0', transform: 'translateY(18px)' }, to: { opacity: '1', transform: 'none' } },
        pop: { from: { opacity: '0', transform: 'scale(.6)' }, to: { opacity: '1', transform: 'scale(1)' } },
        aurora: {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(8%,-6%) scale(1.08)' },
          '66%': { transform: 'translate(-6%,7%) scale(.94)' },
        },
        spin: { to: { transform: 'rotate(360deg)' } },
        unspin: { to: { transform: 'rotate(-360deg)' } },
        breathe: { '0%,100%': { transform: 'scale(1)' }, '50%': { transform: 'scale(1.04)' } },
        morph: {
          '0%,100%': { borderRadius: '58% 42% 46% 54% / 52% 44% 56% 48%' },
          '50%': { borderRadius: '44% 56% 58% 42% / 46% 58% 42% 54%' },
        },
      },
      animation: {
        rise: 'rise .9s cubic-bezier(.2,.7,.2,1) both',
        pop: 'pop .7s cubic-bezier(.3,1.4,.5,1) both',
        aurora: 'aurora 18s ease-in-out infinite',
        orbit: 'spin 80s linear infinite',
        unorbit: 'unspin 80s linear infinite',
        breathe: 'breathe 7s ease-in-out infinite',
        morph: 'morph 14s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
