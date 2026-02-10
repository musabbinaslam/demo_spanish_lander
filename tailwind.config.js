
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      colors: {
        dk: {
          primary: '#0f172a', // Deep Navy (Slate 900 base)
          secondary: '#1e3a8a', // Lighter Navy
          accent: '#b45309', // Gold/Bronze
          action: '#dc2626', // Urgent Red
          surface: '#f8fafc', // Very light gray/blue
        }
      },
      backgroundImage: {
        // 'hero-pattern': "url('/src/assets/california_highway_background.png')", 
      },
      animation: {
        'shake': 'shake 3s cubic-bezier(.36,.07,.19,.97) both infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        shake: {
          '10%, 90%': { transform: 'translate3d(-2px, 0, 0)' },
          '20%, 80%': { transform: 'translate3d(4px, 0, 0)' },
          '30%, 50%, 70%': { transform: 'translate3d(-6px, 0, 0)' },
          '40%, 60%': { transform: 'translate3d(6px, 0, 0)' }
        }
      }
    },
  },
  plugins: [],
}
