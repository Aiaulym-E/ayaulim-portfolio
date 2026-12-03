/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F7F3EC',
        ink: '#111111',
        'ink-soft': '#4A463F',
        terracotta: '#C25B3A',
        'terracotta-deep': '#9E4527',
        teal: '#0F5C5C',
        'teal-deep': '#0A3F3F',
        'line-soft': '#E4DCCE',
      },
      fontFamily: {
        sans: [
          'Inter',
          'Helvetica Neue',
          'Helvetica',
          'Arial',
          'Noto Sans SC',
          'sans-serif',
        ],
      },
      maxWidth: {
        grid: '80rem',
      },
    },
  },
  plugins: [],
};
