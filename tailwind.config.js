/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0C0B',
        surface: '#0F1211',
        raised: '#151917',
        line: '#252a27',
        'line-soft': '#1b1f1d',
        bone: '#EDEEE8',
        smoke: '#8b918d',
        accent: '#A8E063',
        'accent-dim': '#6d8f3f',
        danger: '#E0605C',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(168,224,99,0.35), 0 0 24px -6px rgba(168,224,99,0.35)',
        panel: '0 24px 60px -24px rgba(0,0,0,0.7)',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(18px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        scan: {
          from: { backgroundPosition: '0 0' },
          to: { backgroundPosition: '0 12px' },
        },
      },
      animation: {
        blink: 'blink 1.1s steps(1) infinite',
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both',
        scan: 'scan 2.4s linear infinite',
      },
    },
  },
  plugins: [],
};