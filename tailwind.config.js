/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ngo: {
          navy: '#17243B',
          deepNavy: '#263B59',
          navyLight: '#1f304d',
          gold: '#C6973F',
          goldHover: '#b58632',
          goldLight: '#FDF8EC',
          goldMuted: '#e8cb8e',
          bg: '#F6F7FA',
          card: '#FFFFFF',
          text: '#202938',
          textSecondary: '#718096',
          success: '#16845B',
          successBg: '#E8F5EE',
          warning: '#D99A26',
          warningBg: '#FEF6E9',
          danger: '#D94A4A',
          dangerBg: '#FDF0F0',
          border: '#E2E8F0',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 2px 8px -2px rgba(23, 36, 59, 0.05), 0 1px 4px -1px rgba(23, 36, 59, 0.03)',
        'card-hover': '0 10px 25px -5px rgba(23, 36, 59, 0.08), 0 8px 10px -6px rgba(23, 36, 59, 0.04)',
        'gold-glow': '0 4px 14px 0 rgba(198, 151, 63, 0.35)',
      }
    },
  },
  plugins: [],
}
