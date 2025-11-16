/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}", // scan Angular templates and TS files
  ],
  theme: {
    extend: {
      colors: {
        bg: 'rgb(16, 0, 40)',
        accent: '#00b894',
        'accent-light': '#55efc4',
        card: 'rgb(28, 5, 65)',
        muted: '#aaa',
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        scroll: 'scroll 18s linear infinite',
      },
    },
  },
  plugins: [],
};
