import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#F0F4F8',
          100: '#D9E2EC',
          200: '#BCCCDC',
          300: '#9FB3C8',
          400: '#829AB1',
          500: '#627D98',
          600: '#486581',
          700: '#334E68',
          800: '#243B53',
          900: '#102A43',
        },
        secondary: {
          50: '#F5F3F1',
          100: '#E8E3DE',
          200: '#D4CAC0',
          300: '#BAAB9C',
          400: '#9F8B76',
          500: '#8B7355',
          600: '#6F5C44',
          700: '#584838',
          800: '#443830',
          900: '#362E29',
        },
        accent: {
          50: '#F4F6F7',
          100: '#E3E8EB',
          200: '#C8D3D9',
          300: '#A3B5BE',
          400: '#7A919E',
          500: '#5B7582',
          600: '#4A5F6C',
          700: '#3E4F5A',
          800: '#37434D',
          900: '#313A42',
        },
      },
    },
  },
  plugins: [],
};

export default config;
