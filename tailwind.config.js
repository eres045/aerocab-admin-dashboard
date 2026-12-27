/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        obsidian: {
          950: '#07070d',
          900: '#0b0b14',
          850: '#0f0f1a',
          800: '#131320',
          750: '#181828',
          700: '#1e1e32',
        },
        violet: {
          glow: '#7c5cff',
          deep: '#5b3df5',
        },
      },
      boxShadow: {
        card: '0 8px 32px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.04)',
        'card-light': '0 4px 20px rgba(15, 23, 42, 0.05), 0 1px 2px rgba(15, 23, 42, 0.04)',
        'glow-purple': '0 0 28px rgba(109, 74, 255, 0.28)',
        'glow-green': '0 0 18px rgba(16, 185, 129, 0.3)',
      },
      borderColor: {
        subtle: 'rgba(255, 255, 255, 0.065)',
      },
    },
  },
  plugins: [],
};
