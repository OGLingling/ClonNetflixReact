import type { Config } from 'tailwindcss'

const config = {
  content: [
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist', 'Geist Fallback', 'sans-serif'],
        display: ['Bebas Neue', 'sans-serif'],
        mono: ['Geist Mono', 'Geist Mono Fallback', 'monospace'],
      },
      colors: {
        netflix: {
          bg: '#141414',
          card: '#222222',
          red: '#E50914',
          gray: '#564d4d',
          text: '#ffffff',
          muted: '#b3b3b3',
        },
      },
    },
  },
  plugins: [],
} satisfies Config

export default config
