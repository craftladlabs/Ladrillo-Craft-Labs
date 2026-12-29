/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Space Grotesk"', '"Inter"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        // Dynamic Theme-Driven Palette
        cyberLime: 'var(--color-primary)',
        onPrimary: 'var(--color-on-primary)',
        electricCobalt: 'var(--color-secondary)',
        hotMagenta: 'var(--color-accent)',
        surface: 'var(--color-surface)',
        subtle: 'var(--color-bg)',
        paper: 'var(--color-bg)',
        surfaceAlt: 'var(--color-surface-alt)',
        ink: 'var(--color-ink)',
        inkPure: 'var(--color-pure-dark)',
        inkBody: 'var(--color-ink-body)',
        inkMeta: 'var(--color-ink-meta)',
        line: 'var(--color-border)',
      },
      letterSpacing: {
        display: '-0.045em',
        heading: '-0.035em',
        index: '-0.06em',
        label: '0.14em',
        nav: '0.08em',
      },
      transitionTimingFunction: {
        swiss: 'cubic-bezier(0.22, 1, 0.36, 1)',
        roll: 'cubic-bezier(0.76, 0, 0.24, 1)',
      },
    },
  },
  plugins: [],
};
