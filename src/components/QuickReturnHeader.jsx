import { useEffect, useRef, useState } from 'react';
import { CllLogoMark } from './BrandMarks';
import { SwissButton } from './SwissButton';

const NAV_ITEMS = [
  { label: 'Approach', href: '#approach' },
  { label: 'StreamPlayer', href: '#flagship' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Privacy', href: '#privacy' },
  { label: 'Contact', href: '#contact' },
];

const THEME_META = {
  cyber: { label: 'Cyber', swatch: '#B8FF2C', border: '#1E40FF' },
  dark: { label: 'Dark', swatch: '#111318', border: '#B8FF2C' },
  swiss: { label: 'Swiss', swatch: '#FFFFFF', border: '#0F1011' },
};

/**
 * QuickReturnHeader
 * Hides smoothly on scroll down past threshold; returns immediately on scroll up.
 */
export function QuickReturnHeader({ onTransition, theme = 'cyber', onCycleTheme }) {
  const [visible, setVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const lastScrollY = useRef(0);
  const scrollDelta = useRef(0);

  const activeTheme = THEME_META[theme] || THEME_META.cyber;

  useEffect(() => {
    const threshold = 40;
    const minScrollY = 100;

    const onScroll = () => {
      const current = window.scrollY || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0, current / maxScroll)));

      const diff = current - lastScrollY.current;
      scrollDelta.current += diff;

      if (current <= 24) {
        setVisible(true);
        scrollDelta.current = 0;
      } else if (scrollDelta.current > threshold && current > minScrollY && !menuOpen) {
        setVisible(false);
        scrollDelta.current = 0;
      } else if (scrollDelta.current < -threshold) {
        setVisible(true);
        scrollDelta.current = 0;
      }

      lastScrollY.current = current;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    if (onTransition) {
      onTransition(() => {
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'auto' });
      });
    } else {
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 bg-surface border-b border-line transition-transform duration-300 ease-swiss will-change-transform"
      style={{ transform: visible || menuOpen ? 'translateY(0)' : 'translateY(-110%)' }}
    >
      <div className="w-full px-5 md:px-8 py-3 flex items-center justify-between gap-4">
        {/* Uploaded CLL Logo Lockup */}
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, '#top')}
          className="inline-flex items-center gap-3 text-ink no-underline shrink-0"
        >
          <CllLogoMark className="h-6 w-auto" />
          <span className="font-brand text-[18px] text-ink hidden sm:inline">
            craftladlabs
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="font-mono text-[11px] font-medium leading-none tracking-nav uppercase text-inkBody hover:text-electricCobalt transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onCycleTheme}
            title={`Switch theme (current: ${activeTheme.label})`}
            aria-label={`Change theme. Current theme: ${activeTheme.label}`}
            className="inline-flex items-center gap-2 h-9 px-3 border border-line bg-surfaceAlt hover:border-electricCobalt text-ink font-mono text-[11px] font-medium uppercase tracking-[0.06em] transition-colors cursor-pointer"
          >
            <span
              className="w-3 h-3 inline-block shrink-0"
              style={{ backgroundColor: activeTheme.swatch, border: `1.5px solid ${activeTheme.border}` }}
            />
            <span>{activeTheme.label}</span>
          </button>

          <SwissButton
            href="https://shorturl.at/KRSsh"
            external
            variant="primary"
            hoverLabel="Get APK v2.0.1"
            onTransition={onTransition}
            className="hidden sm:inline-flex !py-2.5 !px-4 !text-[11px]"
          >
            Download v2.0.1
          </SwissButton>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="lg:hidden w-9 h-9 bg-cyberLime text-onPrimary flex items-center justify-center cursor-pointer"
          >
            {menuOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path strokeLinecap="square" d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path strokeLinecap="square" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* GPU-only scroll progress bar */}
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-surface border-t border-line px-5 pt-6 pb-16 min-h-[calc(100vh-58px)] flex flex-col justify-between">
          <nav className="flex flex-col gap-5" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="font-heading text-[34px] font-bold leading-[1.08] tracking-[-0.03em] text-ink hover:text-electricCobalt border-b border-line pb-4"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-8 space-y-3">
            <SwissButton
              onClick={onCycleTheme}
              variant="secondary"
              className="w-full"
            >
              Theme: {activeTheme.label} (Change)
            </SwissButton>
            <SwissButton
              href="https://shorturl.at/KRSsh"
              external
              variant="primary"
              hoverLabel="Get APK v2.0.1"
              onTransition={onTransition}
              className="w-full"
            >
              Download StreamPlayer v2.0.1
            </SwissButton>
            <SwissButton
              href="https://github.com/craftladlabs"
              external
              variant="secondary"
              onTransition={onTransition}
              className="w-full"
            >
              GitHub Organization
            </SwissButton>
          </div>
        </div>
      )}
    </header>
  );
}
