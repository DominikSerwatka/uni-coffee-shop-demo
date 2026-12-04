/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        coffee: {
          50: '#fff0f6',
          100: '#ffd6e8',
          200: '#ffadd2',
          300: '#ff78b6',
          400: '#ff479b',
          500: '#ec2281',
          600: '#cc1168',
          700: '#a30d53',
          800: '#830d45',
          900: '#680a37',
          950: '#470425',
        },
        cream: {
          50: '#fff5fa',
          100: '#ffe3f1',
          200: '#ffc4e2',
        },
        caramel: {
          400: '#ff5cad',
          500: '#ff1f8e',
          600: '#e00070',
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
