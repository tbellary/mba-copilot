import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        columbia: {
          50: '#f0f7ff',
          100: '#e0efff',
          200: '#b9dfff',
          300: '#7cc4ff',
          400: '#36a5ff',
          500: '#0c87f2',
          600: '#006fcf',
          700: '#0058a7',
          800: '#004a8a',
          900: '#003d72',
        },
        // Dark mode: the gray scale is flipped, so low numbers are dark and high are light.
        slate: {
          50: '#0f1218',
          100: '#222835',
          200: '#2c3341',
          300: '#3d4657',
          400: '#818b9e',
          500: '#9aa4b6',
          600: '#bac2cf',
          700: '#d4d9e2',
          800: '#e8ebf1',
          900: '#f5f7fa',
        },
      },
      // Dark mode: surfaces and pale highlights become dark. `text-white` stays white.
      backgroundColor: {
        white: '#171b24',
        columbia: { 50: '#16263a', 100: '#1b3452' },
        blue: { 50: '#16263a' },
        red: { 50: '#331b1f', 100: '#44222a' },
        amber: { 50: '#2e2616' },
      },
      // Dark mode: colored text is lightened so it stays readable.
      textColor: {
        columbia: { 600: '#4db0ff', 700: '#7cc4ff', 800: '#b9dfff' },
        red: { 600: '#f87171', 700: '#fca5a5' },
        green: { 600: '#4ade80' },
        yellow: { 600: '#facc15' },
        amber: { 700: '#fbbf24', 800: '#fcd34d', 900: '#fde68a' },
      },
    },
  },
  plugins: [],
};

export default config;
