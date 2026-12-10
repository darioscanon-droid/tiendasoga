/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          dark: '#0f2922',
          forest: '#16423c',
          leaf: '#2d6a4f',
          emerald: '#52b788',
          mint: '#74c69d',
          gold: '#e9c46a',
          sand: '#f4a261',
          cream: '#f8faf8',
          charcoal: '#11221d',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 10px 30px -10px rgba(22, 66, 60, 0.08)',
        'card': '0 15px 35px -5px rgba(15, 41, 34, 0.12)',
        'elevated': '0 25px 50px -12px rgba(15, 41, 34, 0.25)',
      },
    },
  },
  plugins: [],
};
