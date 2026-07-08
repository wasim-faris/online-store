/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FFFFFF',
        'bg-secondary': '#FAF8F5',
        'text-primary': '#1E1E1E',
        'text-secondary': '#6B6B6B',
        brown: {
          DEFAULT: '#8B5E3C',
          dark: '#5C3A21',
          light: '#C8A27C',
          50: '#FAF6F2',
          100: '#F2E8DC',
          200: '#E4CEB5',
          300: '#D4AE8A',
          400: '#C8A27C',
          500: '#8B5E3C',
          600: '#7A5234',
          700: '#5C3A21',
          800: '#3D2510',
          900: '#1E1208',
        },
        border: '#EAEAEA',
        success: '#3D7A52',
        error: '#C0392B',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'skeleton-pulse': 'skeleton-pulse 1.5s ease-in-out infinite',
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        'skeleton-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      transitionTimingFunction: {
        'premium': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      boxShadow: {
        'card': '0 2px 16px rgba(0,0,0,0.06)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.12)',
        'nav': '0 1px 0 rgba(0,0,0,0.08)',
        'drawer': '4px 0 24px rgba(0,0,0,0.12)',
      },
      borderRadius: {
        'card': '16px',
      },
    },
  },
  plugins: [],
}
