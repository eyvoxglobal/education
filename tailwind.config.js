/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        conwest: {
          canvas: '#FFFFFF',
          surface: '#F0F2F1',
          soft: '#F7F7F6',
          sage: '#D4DDD9',
          sageDeep: '#CFD8D5',
          dark: '#1A1A1A',
          footer: '#222222',
          muted: '#6B6E6D',
          orange: '#FF8200',
          olive: '#787860',
          gold: '#D99B26'
        }
      },
      fontFamily: {
        sans: ['Inter', 'Helvetica Neue', 'Arial', 'sans-serif']
      },
      letterSpacing: {
        tightest: '-0.03em'
      },
      borderRadius: {
        card: '16px',
        hero: '20px'
      }
    }
  },
  plugins: []
};
