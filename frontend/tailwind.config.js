/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0f0f12',
        foreground: '#f5f5f7',
        primary: {
          DEFAULT: '#7c3aed',
          foreground: '#ffffff',
        },
        muted: '#202025',
      },
      boxShadow: {
        glow: '0 0 25px rgba(124, 58, 237, 0.35)'
      }
    },
  },
  plugins: [],
};