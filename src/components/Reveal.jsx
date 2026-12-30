import { useEffect, useRef, useState } from 'react';

/**
 * Reveal
 * GPU-only scroll-driven reveal that animates once and stays settled.
 * Supports:
 * - "fade-up" (default): transform (translate3d) + opacity
 * - "curtain": clip-path inset curtain wipe for editorial media frames
 */
export function Reveal({ children, delay = 0, variant = 'fade-up', className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const revealIfInView = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.98 && rect.bottom > 0) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfInView()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(el);
          }
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px -12px 0px' }
    );

    observer.observe(el);

    const onScroll = () => {
      if (revealIfInView()) {
        observer.unobserve(el);
        window.removeEventListener('scroll', onScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const baseClass = variant === 'curtain' ? 'swiss-curtain' : 'swiss-reveal';

  return (
    <div
      ref={ref}
      className={`${baseClass} ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
