/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Light sky blue theme from new reference
        sky: {
          50: '#F0F9FF',
          100: '#E0F2FE',
          200: '#BAE6FD',
          300: '#7DD3FC',
          400: '#38BDF8',
          500: '#0EA5E9',
          600: '#0284C7',
          700: '#0369A1',
          800: '#075985',
          900: '#0C4A6E',
        },
        cream: {
          50: '#FDFCFB',
          100: '#F5F1E8',
          200: '#EDE6D8',
          300: '#E5D9C5',
        },
        // Bright cyan/blue accent
        primary: {
          light: '#4FC3F7',
          DEFAULT: '#03A9F4', // Bright blue from reference
          dark: '#0288D1',
        },
        // Purple for special elements
        purple: {
          light: '#BA68C8',
          DEFAULT: '#9C27B0',
          dark: '#7B1FA2',
          gradient: {
            from: '#9C27B0',
            to: '#673AB7',
          },
        },
        // Heat map colors (keep existing)
        heat: {
          cold: '#4472CA',
          cool: '#5FB3DA',
          warm: '#FDB462',
          hot: '#E94B4B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.25em',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      boxShadow: {
        glass: 'inset 0 1px 0 0 rgba(255,255,255,0.06), 0 20px 40px -12px rgba(0,0,0,0.55)',
        'glass-hover':
          'inset 0 1px 0 0 rgba(255,255,255,0.1), 0 28px 56px -12px rgba(0,0,0,0.65)',
        orb: '0 0 80px 8px rgba(76,201,240,0.35), inset 0 -18px 40px rgba(0,0,0,0.45)',
        'orb-warm': '0 0 90px 10px rgba(251,191,36,0.35), inset 0 -18px 40px rgba(0,0,0,0.45)',
      },
      keyframes: {
        floatY: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        drift: {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(18px)' },
        },
        auroraShift: {
          '0%, 100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(6%, -4%) scale(1.15)' },
          '66%': { transform: 'translate(-5%, 5%) scale(1.08)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        rainFall: {
          from: { transform: 'translateY(-120%)', opacity: '0' },
          '15%': { opacity: '1' },
          to: { transform: 'translateY(420%)', opacity: '0' },
        },
        snowFall: {
          from: { transform: 'translateY(-120%) translateX(0) rotate(0deg)', opacity: '0' },
          '15%': { opacity: '1' },
          to: { transform: 'translateY(420%) translateX(14px) rotate(180deg)', opacity: '0' },
        },
      },
      animation: {
        'float-y': 'floatY 7s ease-in-out infinite',
        drift: 'drift 9s ease-in-out infinite',
        'aurora-shift': 'auroraShift 22s ease-in-out infinite',
        shimmer: 'shimmer 2.2s linear infinite',
        'fade-up': 'fadeUp 0.6s cubic-bezier(0.22,1,0.36,1) both',
        'spin-slow': 'spinSlow 18s linear infinite',
        'rain-fall': 'rainFall 1.1s linear infinite',
        'snow-fall': 'snowFall 3.2s linear infinite',
      },
    },
  },
  plugins: [],
};
