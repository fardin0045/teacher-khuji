import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './messages/**/*.json',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#effaf6',
          100: '#d8f3e8',
          200: '#b4e7d3',
          300: '#83d4b8',
          400: '#4bb998',
          500: '#239b7c',
          600: '#147d65',
          700: '#106451',
          800: '#104f42',
          900: '#0d4036',
          950: '#073f36',
        },
        gold: {
          100: '#fff4cc',
          300: '#f9d76b',
          400: '#f5b928',
          500: '#e5a50d',
        },
        ink: '#172b26',
        paper: '#fbfcf8',
      },
      boxShadow: {
        soft: '0 14px 40px rgba(16, 79, 66, 0.08)',
        card: '0 8px 24px rgba(23, 43, 38, 0.06)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      fontFamily: {
        sans: ['Noto Sans Bengali', 'Inter', 'sans-serif'],
        english: ['Inter', 'Noto Sans Bengali', 'sans-serif'],
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(circle at 78% 24%, rgba(35,155,124,0.12), transparent 34%)',
      },
    },
  },
  plugins: [],
};

export default config;
