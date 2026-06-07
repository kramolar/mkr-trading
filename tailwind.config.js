/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        navy:    { DEFAULT: '#0b1f3a', mid: '#122b52', dark: '#081628' },
        gold:    { DEFAULT: '#c9a84c', light: '#e8c96a', dark: '#a8872e' },
        cream:   { DEFAULT: '#f7f3ec', dark: '#f0ece4' },
      },
      fontFamily: {
        oswald: ['Oswald', 'sans-serif'],
        sans:   ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
