module.exports = {
  content: [
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./developer/components/**/*.{js,jsx,ts,tsx}",
    "./placement/components/**/*.{js,jsx,ts,tsx}",
    "./research/components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dev-dark': '#0a0e27',
        'dev-darker': '#050609',
        'dev-green': '#00ff88',
        'dev-blue': '#0099ff',
        'dev-text': '#f0f0f0',
        'dev-text-dim': '#a0a0a0',
      },
      backgroundImage: {
        'dev-gradient': 'linear-gradient(135deg, #0a0e27 0%, #1a1d35 100%)',
      },
      boxShadow: {
        'neon-green': '0 0 20px rgba(0, 255, 136, 0.5)',
        'neon-blue': '0 0 20px rgba(0, 153, 255, 0.5)',
        'neon-glow': '0 0 30px rgba(0, 255, 136, 0.3), 0 0 60px rgba(0, 153, 255, 0.2)',
      },
      animation: {
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { opacity: 1, filter: 'drop-shadow(0 0 10px rgba(0, 255, 136, 0.4))' },
          '50%': { opacity: 0.8, filter: 'drop-shadow(0 0 20px rgba(0, 255, 136, 0.6))' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
