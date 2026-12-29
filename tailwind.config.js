/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Light mode colors
        light: {
          bg: {
            primary: '#f8f9fb',
            secondary: '#f0f3f8',
            tertiary: '#e8ecf3',
          },
          text: {
            primary: '#0a0a0a',
            secondary: '#4a5568',
            tertiary: '#7a8896',
          },
          border: '#e2e8f0',
          accent: '#3b82f6',
        },
        // Dark mode colors
        dark: {
          bg: {
            primary: '#0a0e27',
            secondary: '#0f1437',
            tertiary: '#151d3f',
          },
          text: {
            primary: '#f5f7fa',
            secondary: '#d1d5db',
            tertiary: '#9ca3af',
          },
          border: '#2d3748',
          accent: '#60a5fa',
        },
        // Brand colors
        primary: '#3b82f6',
        secondary: '#a855f7',
        accent: '#06b6d4',
        neon: {
          blue: '#00d4ff',
          purple: '#a855f7',
          pink: '#ec4899',
        },
      },
      backgroundColor: {
        'glass-light': 'rgba(255, 255, 255, 0.7)',
        'glass-dark': 'rgba(15, 20, 55, 0.5)',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glow-blue': '0 0 20px rgba(59, 130, 246, 0.3)',
        'glow-purple': '0 0 20px rgba(168, 85, 247, 0.3)',
        'glow-cyan': '0 0 20px rgba(6, 182, 212, 0.3)',
        'premium': '0 20px 60px rgba(0, 0, 0, 0.3)',
        'glass': '0 8px 32px rgba(31, 38, 135, 0.37)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'glass-light': 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
        'glass-dark': 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'slide-in': 'slide-in 0.5s ease-out',
        'fade-in': 'fade-in 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.6', boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)' },
          '50%': { opacity: '1', boxShadow: '0 0 30px rgba(59, 130, 246, 0.6)' },
        },
        'slide-in': {
          'from': { opacity: '0', transform: 'translateX(-10px)' },
          'to': { opacity: '1', transform: 'translateX(0)' },
        },
        'fade-in': {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
      },
      transitionDuration: {
        '400': '400ms',
        '500': '500ms',
      },
    },
  },
  plugins: [],
}
