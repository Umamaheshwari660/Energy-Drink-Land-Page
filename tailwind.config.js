/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        black: '#222123',
        primary: {
          DEFAULT: '#ff3b30',
          50: '#fff1f0',
          100: '#ffd7d4',
          200: '#ffafa9',
          300: '#ff837e',
          400: '#ff5d59',
          500: '#ff3b30',
          600: '#e02e28',
          700: '#b3241f',
          800: '#871a16',
          900: '#5a0f0c',
        },
        'dark-brown': '#523122',
        'mid-brown': '#a26833',
        'light-brown': '#e3a458',
        'red-brown': '#7f3b2d',
        'milk-yellow': '#e3d3bc',
        'milk': '#faeade',
      },
      fontFamily: {
        sans: ['Antonio', 'ui-sans-serif', 'system-ui'],
        paragraph: ['ProximaNova', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
