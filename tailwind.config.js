/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { navy: { 950: '#050914', 900: '#0a1128', 800: '#0f1a3a', 700: '#16254f' } },
      fontFamily: { sans: ['Sora', 'system-ui', 'sans-serif'], mono: ['"JetBrains Mono"', 'monospace'] },
      keyframes: { rise: { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'none' } },
                   scan: { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(100%)' } } },
      animation: { rise: 'rise .35s ease-out both', scan: 'scan 3s linear infinite' }
    }
  },
  plugins: []
};
