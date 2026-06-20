/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'void': '#050509',
        'deep-cosmos': '#080B14',
        'stellar-blue': '#00E5FF',
        'cosmic-violet': '#8B5CF6',
        'silver-mist': '#A8B2C8',
        'star-white': '#E8EDF5',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        accent: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        drift: 'drift 20s ease-in-out infinite',
        'drift-slow': 'drift 25s ease-in-out infinite reverse',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'fade-in': 'fade-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '25%': { transform: 'translate(40px, -30px) scale(1.05)' },
          '50%': { transform: 'translate(-20px, 20px) scale(0.95)' },
          '75%': { transform: 'translate(30px, 40px) scale(1.02)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 30px rgba(0, 229, 255, 0.25), inset 0 1px 0 rgba(255,255,255,0.15)' },
          '50%': { boxShadow: '0 0 60px rgba(0, 229, 255, 0.5), 0 0 120px rgba(0, 229, 255, 0.2), inset 0 1px 0 rgba(255,255,255,0.15)' },
        },
        'fade-in': {
          '0%': { opacity: '0', filter: 'blur(4px)' },
          '100%': { opacity: '1', filter: 'blur(0px)' },
        },
      },
      backgroundImage: {
        'hero-radial': 'radial-gradient(ellipse at center, rgba(0,229,255,0.15) 0%, rgba(139,92,246,0.08) 40%, transparent 70%)',
        'btn-primary': 'linear-gradient(135deg, #00E5FF 0%, #8B5CF6 100%)',
      },
      boxShadow: {
        'glow-blue': '0 0 30px rgba(0, 229, 255, 0.25)',
        'glow-blue-strong': '0 0 60px rgba(0, 229, 255, 0.5), 0 8px 32px rgba(0, 229, 255, 0.35)',
        glass: '0 4px 24px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(0, 229, 255, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
        'glass-hover': '0 8px 48px rgba(0, 0, 0, 0.5), 0 0 40px rgba(0, 229, 255, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
      },
      backdropBlur: {
        glass: '20px',
      },
      maxWidth: {
        container: '1280px',
      },
    },
  },
  plugins: [],
};
