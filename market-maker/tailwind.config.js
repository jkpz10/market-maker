/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.tsx', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        ink: '#000000',
        secondary: '#666666',
        canvas: '#F9F9F9',
        line: '#BEBEBE',
        muted: '#A8A8A8',
        rose: '#CF9EAC',
      },
    },
  },
  plugins: [],
};
