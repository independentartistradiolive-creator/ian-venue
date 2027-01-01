/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        fire: '#ff4d1c',
        ice: '#38bdf8',
        gold: '#d4af37',
        stage: '#07090f',
      },
    },
  },
  plugins: [],
};
