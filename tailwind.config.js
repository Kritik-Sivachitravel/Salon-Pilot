/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f4f6fa',
          100: '#e6eaf2',
          200: '#d1d9e8',
          300: '#b0bfd6',
          400: '#899dbe',
          500: '#6c7fa3',
          600: '#576686',
          700: '#48536d',
          800: '#3d475b',
          900: '#363e4e',
          950: '#23272f',
        },
        accent: {
          50: '#fdf4f2',
          100: '#fbe8e3',
          200: '#f7d1c7',
          300: '#f0af9d',
          400: '#e8856d',
          500: '#dd6248',
          600: '#cb4a33',
          700: '#aa3928',
          800: '#8c3227',
          900: '#742e25',
          950: '#3e1410',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'ui-serif', 'Georgia', 'serif'],
      },
      spacing: {
        '128': '32rem',
      },
      height: {
        '128': '32rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      boxShadow: {
        soft: '0 2px 15px rgba(0, 0, 0, 0.05)',
        medium: '0 4px 20px rgba(0, 0, 0, 0.08)',
      },
    },
  },
  plugins: [],
};