export function CllLogoMark({ className = 'h-7 w-auto', variant = 'blue' }) {
  const src = variant === 'square' ? '/cll-logo-square.png' : '/cll-logo-blue.png';
  return (
    <img
      src={src}
      alt="CLL logo"
      className={`object-contain select-none ${className}`}
      draggable={false}
    />
  );
}

export function StreamPlayerDefs() {
  return (
    <svg width="0" height="0" className="hidden" aria-hidden="true">
      <defs>
        <radialGradient id="spBaseGlow" cx="50%" cy="50%" r="75%">
          <stop offset="0%" stopColor="#1A0D18" />
          <stop offset="60%" stopColor="#0E070D" />
          <stop offset="100%" stopColor="#060205" />
        </radialGradient>
        <linearGradient id="spOrbitHotPink" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF2A85" />
          <stop offset="50%" stopColor="#FF2A85" />
          <stop offset="100%" stopColor="#FF85B8" />
        </linearGradient>
        <linearGradient id="spOrbitRose" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E40FF" />
          <stop offset="50%" stopColor="#FF2A85" />
          <stop offset="100%" stopColor="#FFB5D5" />
        </linearGradient>
        <linearGradient id="spCorePink" x1="0%" y1="30%" x2="100%" y2="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#FFB5D5" />
          <stop offset="100%" stopColor="#FF2A85" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function StreamPlayerMark({ className = 'w-16 h-16' }) {
  return (
    <svg viewBox="0 0 512 512" className={className} aria-label="StreamPlayer Pulsar Vortex Logo">
      <rect width="512" height="512" rx="0" ry="0" fill="url(#spBaseGlow)" />
      <g transform="translate(256, 256)">
        <path d="M -160,0 A 160,160 0 1,1 0,160 L -12,120 A 120,120 0 1,0 -120,0 Z" fill="url(#spOrbitRose)" opacity="0.92" />
        <path d="M 160,0 A 160,160 0 1,1 0,-160 L 12,-120 A 120,120 0 1,0 120,0 Z" fill="url(#spOrbitHotPink)" opacity="0.96" />
        <path
          d="M -42,-64 C -42,-72 -33,-77 -26,-72 L 78,-10 C 85,-6 85,5 78,9 L -26,71 C -33,76 -42,71 -42,63 Z"
          fill="#120710"
          stroke="url(#spOrbitHotPink)"
          strokeWidth="4"
        />
        <path d="M -34,-50 L 58,0 L -34,50 Z" fill="url(#spCorePink)" />
        <path d="M -34,-50 L 58,0 L -34,0 Z" fill="#FFFFFF" opacity="0.4" />
      </g>
    </svg>
  );
}
