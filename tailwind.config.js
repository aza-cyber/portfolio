/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0fdf4',
          100: '#dcfce7',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          900: '#065f46',
          950: '#022c22',
        },
        chocolate: {
          50: '#fdf8f6',
          100: '#fee8d8',
          200: '#fed7b5',
          300: '#fdba8b',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
          950: '#431407',
        },
        neutral: {
          light: {
            50: '#fdf2f8',
            100: '#fce7f3',
            500: '#f3e8ff',
          },
          dark: {
            900: '#0f172a',
            950: '#020617',
          }
        },
        darkgreen: {
          950: '#022c22',
          900: '#065f46',
          800: '#047857',
          700: '#059669',
          600: '#16a34a',
          500: '#22c55e',
          400: '#4ade80',
          300: '#86efac',
        },
        accent: {
          gold: {
            400: '#f59e0b',
            500: '#d97706',
          }
        },
        slate: {
          950: '#020617',
        }
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}
