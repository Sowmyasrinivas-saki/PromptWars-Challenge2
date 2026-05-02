import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        saffron: '#FF9933',
        'india-green': '#138808',
        'ashoka-blue': '#1a3a6b',
        'deep-navy': '#0f2560',
        'light-bg': '#f0f4ff',
        'step-bg': '#f8faff',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.3s ease-out forwards',
        'slide-in': 'slideIn 0.25s ease-out forwards',
      },
    },
  },
  plugins: [],
} satisfies Config
