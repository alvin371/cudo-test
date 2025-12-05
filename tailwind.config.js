/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#b02424',
        secondary: '#f7f7fa',
        slate: '#6b778c',
        sky: '#cbe4ff',
        accent: '#fbb03b',
        navy: '#2c3f73',
      },
      boxShadow: {
        card: '0 6px 18px rgba(0,0,0,0.06)',
      },
      borderRadius: {
        xl: '18px',
      },
      fontFamily: {
        sans: ['\"Poppins\"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
