/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // ── Theme-aware (CSS var) colors ──
        'page':    'var(--page-bg)',
        'surface': 'var(--surface)',
        'card':    'var(--card-bg)',
        'tx':      'var(--tx-primary)',
        'tx2':     'var(--tx-2)',
        'tx3':     'var(--tx-3)',
        // Collab4Growth palette
        c1: '#171715',
        c2: '#222220',
        c3: '#2c2c2a',
        off: '#f4f3ef',
        teal: '#00b49a',
        teal2: '#00d4b6',
        danger: '#ff3d2e',
        gold: '#f0c040',
        t1: '#111110',
        t2: '#44443f',
        t3: '#88887f',
        // DermaKit palette (additional)
        ink: '#111110',
        ink2: '#2a2a28',
        ink3: '#444440',
        teal3: '#00f5cc',
        danger2: '#ff4433',
        goldbg: '#fffbee',
        muted: '#77776f',
        border: '#e4e3de',
        dark: '#151513',
        dark2: '#1e1e1c',
        dark3: '#272725',
      },
      fontFamily: {
        // Collab4Growth fonts
        clash: ['var(--font-clash)', 'sans-serif'],
        sans: ['var(--font-jakarta)', 'sans-serif'],
        // DermaKit fonts
        display: ['Fraunces', 'Georgia', 'serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'monospace'],
      },
      animation: {
        ticker: 'ticker 35s linear infinite',
        blink: 'blink 2s ease-in-out infinite',
        pulse_slow: 'pulse 3s ease-in-out infinite',
        'glow-pulse': 'glowPulse 4s ease-in-out infinite',
        'count-up': 'countUp 0.5s ease-out forwards',
        'bar-fill': 'barFill 1.2s ease-out forwards',
        floatSlow: 'floatSlow 8s ease-in-out infinite',
        shimmer: 'shimmer 2.4s linear infinite',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.15 },
        },
        glowPulse: {
          '0%, 100%': { opacity: 0.4, transform: 'scale(1)' },
          '50%': { opacity: 0.7, transform: 'scale(1.05)' },
        },
        barFill: {
          '0%': { width: '0%' },
          '100%': { width: 'var(--target-width)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      backgroundImage: {
        'hero-mesh': `
          radial-gradient(ellipse 110% 70% at 70% -10%, rgba(0,180,154,0.18) 0%, transparent 55%),
          radial-gradient(ellipse 50% 40% at 0% 100%, rgba(0,180,154,0.08) 0%, transparent 55%)
        `,
        'hero-grid': `
          linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)
        `,
      },
    },
  },
  plugins: [],
}
