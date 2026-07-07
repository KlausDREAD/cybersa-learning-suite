/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0a1628',
        'navy-light': '#111d32',
        'navy-border': '#1a2744',
        'electric-blue': '#00d4ff',
        amber: '#ff8c00',
      },
    },
  },
  plugins: [],
}
