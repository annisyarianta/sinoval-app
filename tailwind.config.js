/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] },
      colors: { teal: '#03B0AC', cyan: '#05B0DD', lime: '#DCE020', deep: '#00798C' },
    },
  },
  plugins: [],
}
