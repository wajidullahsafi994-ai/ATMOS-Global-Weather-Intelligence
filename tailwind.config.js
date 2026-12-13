/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // ATMOS AURA Night Theme - Crisp, inky night palette
        'aura-night': {
          bg: '#0C141E',        // Background
          surface: '#142230',   // Cards and panels
          text: '#F5F2E9',      // Primary text
          border: '#304251',    // Borders and dividers
          accent: '#F2B365',    // Warm amber accent
        },
        // ATMOS AURA Day Theme - Warm paper palette
        'aura-day': {
          bg: '#EFECE4',        // Background
          surface: '#FAF8F2',   // Cards and panels
          text: '#182532',      // Primary text
          border: '#CECFC8',    // Borders and dividers
          accent: '#28685D',    // Teal accent
        },
        // Chart and legend colors (readable in both themes)
        'aura-chart': {
          blue: '#5B9BD5',
          teal: '#28685D',
          amber: '#F2B365',
          orange: '#E89A47',
          green: '#70AD47',
          red: '#E74C3C',
          purple: '#9B8DC7',
          cyan: '#4DC3D1',
        },
        // Temperature heat map
        'temp': {
          cold: '#4A90E2',
          cool: '#5DADE2',
          mild: '#F2B365',
          warm: '#E89A47',
          hot: '#E74C3C',
        },
        // Air quality scale
        'aqi': {
          good: '#70AD47',
          moderate: '#F2B365',
          sensitive: '#E89A47',
          unhealthy: '#E74C3C',
          'very-unhealthy': '#C0392B',
        },
      },
      fontFamily: {
        // Sans-serif for controls and metrics
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Oxygen',
          'Ubuntu',
          'Cantarell',
          'sans-serif',
        ],
        // Editorial serif for display headings
        serif: [
          'Georgia',
          'Cambria',
          'Times New Roman',
          'Times',
          'serif',
        ],
      },
      letterSpacing: {
        widest2: '0.25em',
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'aura-sm': '0 2px 8px rgba(0, 0, 0, 0.1)',
        'aura-md': '0 4px 16px rgba(0, 0, 0, 0.12)',
        'aura-lg': '0 8px 24px rgba(0, 0, 0, 0.15)',
        'aura-night': '0 4px 16px rgba(0, 0, 0, 0.3)',
        'aura-day': '0 2px 12px rgba(0, 0, 0, 0.08)',
        'hero-gradient': 'inset 0 -120px 80px -40px rgba(12, 20, 30, 0.9)',
        'hero-gradient-day': 'inset 0 -120px 80px -40px rgba(239, 236, 228, 0.7)',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          from: { opacity: '0', transform: 'translateX(-10px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 150ms ease-out',
        'fade-up': 'fadeUp 200ms cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-in': 'slideIn 150ms ease-out',
      },
    },
  },
  plugins: [],
};
