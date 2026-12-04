/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        coffee: {
          50: '#faf6f1',
          100: '#f3e9dc',
          200: '#e5d0b8',
          300: '#d4b28c',
          400: '#be8e5f',
          500: '#a67244',
          600: '#8a5934',
          700: '#6e4429',
          800: '#553522',
          900: '#3c2418',
          950: '#24140d',
        },
        cream: {
          50: '#fdfbf7',
          100: '#f7f1e6',
          200: '#ede1cd',
        },
        caramel: {
          400: '#d98a3c',
          500: '#c47228',
          600: '#a5581b',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'Times', 'serif'],
      },
    },
  },
  plugins: [],
};
