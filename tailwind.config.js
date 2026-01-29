/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#137fec',
        'background-light': '#f6f7f8',
        'background-dark': '#0a0d12',
        danger: '#ff4d4d',
        success: '#00e676',
        glass: 'rgba(25, 38, 51, 0.7)',
        'accent-green': '#00ff9d',
        'accent-red': '#ff3b3b',
        'glass-white': 'rgba(255, 255, 255, 0.05)',
        'glass-border': 'rgba(255, 255, 255, 0.12)',
        positive: '#00ff88',
        negative: '#ff3b3b',
        'neon-green': '#39ff14',
        'neon-blue': '#00f3ff',
        'neon-red': '#ff3131',
      },
      fontFamily: {
        display: ['Manrope', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '0.5rem',
        lg: '1rem',
        xl: '1.5rem',
        '2xl': '2rem',
        full: '9999px',
      },
      boxShadow: {
        'neon-primary': '0 0 20px rgba(19, 127, 236, 0.3)',
        'neon-green': '0 0 15px rgba(0, 255, 157, 0.15)',
        'neon-red': '0 0 15px rgba(255, 59, 59, 0.15)',
      },
    },
  },
  plugins: [],
}
