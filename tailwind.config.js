/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: '#fcc244',
          dark: '#1d1d1d',
          beige: '#fcf8f1',
          cream: '#f4f4f4',
        },
        primary: {
          50: '#fffceb',
          100: '#fff5c7',
          200: '#ffee91',
          300: '#ffdf54',
          400: '#fcc244', // Crextio Yellow
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
          950: '#451a03',
        },
        surface: {
          50: '#fcf8f1', // Background beige
          100: '#f4f4f4', // Card background
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#1d1d1d', // Primary text dark
          950: '#0a0a0a',
        },
        pro: {
          orange: '#F26522',
          green: '#1E4620',
          greenDark: '#0F2E1B',
          bg: '#E5E7EB',
          card: '#FFFFFF',
          text: '#374151',
          textLight: '#9CA3AF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'Noto Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
