/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        grotesk: ['"Space Grotesk"', 'sans-serif'],
      },
      colors: {
        'sol-purple': '#9945FF',
        'sol-green': '#00FFA3',
        'sol-orange': '#FF6B35',
        'sol-gold': '#FFD700',
        'sol-red': '#FF3355',
        'sol-cyan': '#00D4FF',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'rain-fall': 'rain 1.5s linear infinite',
        'score-count': 'countUp 1.5s ease-out forwards',
      },
      keyframes: {
        rain: {
          '0%': { transform: 'translateY(-100%)', opacity: '1' },
          '100%': { transform: 'translateY(100vh)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
