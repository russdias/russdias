/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        page: '#000000',
        raised: '#0a0a0a',
        rule: '#242424',
        edge: '#454545',
        ink: '#ededed',
        muted: '#a1a1a1',
        green: '#34d59a',
        amber: '#f5a623',
        red: '#ff6166',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
