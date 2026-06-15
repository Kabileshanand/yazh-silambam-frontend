/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-maroon': '#4A0404',
        'primary-maroon-light': '#6E0808',
        'accent-gold': '#ba0f16',
        'accent-gold-dark': '#ba0f16',
        'accent-red': '#ba0f16',
        'gold': '#ba0f16',
        'gold-light': '#d41219',
        'charcoal-grey': '#0a0c12',
        'charcoal-light': '#333333',
        // Anywhere dashboard colors
        'anywhere-bg': '#15171e',
        'anywhere-card': '#1f232c',
        'anywhere-input': '#2a2f3a',
        'anywhere-accent': '#3598ff',
        'anywhere-accent-hover': '#1e85ef',
        'anywhere-text': '#ffffff',
        'anywhere-text-dim': '#8e95a2',
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        tamil: ['Noto Sans Tamil', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to bottom, rgba(0, 0, 0, 0.3) 0%, rgba(33, 33, 33, 0.8) 100%)',
        'about-gradient': 'linear-gradient(to top, rgba(10, 10, 10, 0.8), transparent)',
      },
      keyframes: {
        'loader-pulse': {
          '0%, 100%': { transform: 'scale(1)', opacity: '1', filter: 'drop-shadow(0 0 10px rgba(186, 15, 22, 0.45))' },
          '50%': { transform: 'scale(1.08)', opacity: '0.88', filter: 'drop-shadow(0 0 22px rgba(186, 15, 22, 0.75))' },
        },
      },
      animation: {
        'loader-pulse': 'loader-pulse 1.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
