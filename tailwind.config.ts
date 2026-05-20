import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#FAF7F2',
        surf: '#F2E8D6',
        espresso: '#18100A',
        cream: '#FAF7F0',
        txt: '#1C1208',
        acc: '#B85C30',
        'acc-light': '#EB956F',
        gold: '#C49A3C',
        sage: '#7D8B70',
        mut: '#5C4030',
        brd: '#E5D8C8',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        hero: ['clamp(3.75rem, 7.5vw, 6.5rem)', { lineHeight: '1.04', letterSpacing: '-0.02em' }],
        display: ['clamp(2.5rem, 4.5vw, 3.75rem)', { lineHeight: '1.08', letterSpacing: '-0.015em' }],
        title: ['clamp(1.5rem, 2.5vw, 2.125rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        body: ['1.0625rem', { lineHeight: '1.78' }],
        small: ['0.875rem', { lineHeight: '1.6' }],
        micro: ['0.6875rem', { lineHeight: '1.4' }],
      },
      spacing: {
        section: 'clamp(5rem, 10vw, 9rem)',
        prose: 'clamp(1.5rem, 5vw, 5rem)',
      },
      borderRadius: {
        card: '10px',
        btn: '6px',
        pill: '9999px',
      },
      boxShadow: {
        warm: '0 4px 24px rgba(184,92,48,0.10), 0 1px 6px rgba(24,16,10,0.08)',
        'warm-lg': '0 12px 48px rgba(184,92,48,0.14), 0 2px 12px rgba(24,16,10,0.10)',
        'glass-dark': '0 4px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)',
        'card-hover': '0 8px 32px rgba(184,92,48,0.18), 0 2px 8px rgba(24,16,10,0.08)',
      },
    },
  },
  plugins: [],
} satisfies Config
