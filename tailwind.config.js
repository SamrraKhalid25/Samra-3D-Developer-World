/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#080B18',
        void: '#050609',
        neon: '#9B5CFF',
        electric: '#00C8FF',
        soft: '#F4F4FF',
        coral: '#FF8A72',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Poppins', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
