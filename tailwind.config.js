/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        majorelle: {
          DEFAULT: '#1D4ED8',
          deep: '#153490',
          vivid: '#1E40AF',
          royal: '#0F256E',
        },
        terracotta: {
          DEFAULT: '#C2410C',
          warm: '#EA580C',
          clay: '#9A3412',
          sand: '#FFF7ED',
        },
        saffron: {
          DEFAULT: '#F59E0B',
          gold: '#D97706',
          light: '#FEF3C7',
        },
        zellige: {
          emerald: '#047857',
          mint: '#10B981',
          turquoise: '#0D9488',
          cream: '#FCF9F2',
          parchment: '#F5EFE0',
        }
      },
      fontFamily: {
        display: ['"Fredoka"', '"Cairo"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', '"Cairo"', 'system-ui', 'sans-serif'],
        arabic: ['"Cairo"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2.4s ease-in-out infinite',
        'card-flip': 'cardFlip 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(245, 158, 11, 0.45)' },
          '50%': { boxShadow: '0 0 24px 6px rgba(245, 158, 11, 0.7)' },
        },
      }
    },
  },
  plugins: [],
};
