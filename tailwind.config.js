/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Pastelito brand palette
        cream: '#FFF8F2',
        dough: '#FFF0E4',
        vanilla: '#FFF5EE',
        'warm-gray': '#F5EEF0',

        // Primary: Deep wine-rose
        chocolate: '#6B1E3C',
        'chocolate-light': '#C97BA0',

        // Accent pinks
        pink: '#F5D5D0',       // Soft Peach
        rose: '#E84070',       // Vibrant Rose (CTA)
        caramel: '#D4A574',    // Warm amber
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Nunito', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.7s ease-out',
        'float': 'float 4s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      boxShadow: {
        'warm': '0 4px 24px rgba(107, 30, 60, 0.12)',
        'warm-lg': '0 12px 48px rgba(107, 30, 60, 0.18)',
      },
    },
  },
  plugins: [],
}
