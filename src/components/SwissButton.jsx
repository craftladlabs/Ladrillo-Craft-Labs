export function SwissButton({
  children,
  hoverLabel,
  href,
  onClick,
  onTransition,
  variant = 'primary',
  external = false,
  className = '',
  type = 'button',
  disabled = false,
}) {
  const variantClass = {
    primary: 'swiss-btn-primary',
    dark: 'swiss-btn-dark',
    secondary: 'swiss-btn-secondary',
    accent: 'swiss-btn-accent',
    ghostDark: 'swiss-btn-ghost-dark',
  }[variant] || 'swiss-btn-primary';

  const content = (
    <span className="swiss-btn-roll">
      <span>{children}</span>
      <span aria-hidden="true">{hoverLabel || children}</span>
    </span>
  );

  const handleLinkClick = (e) => {
    if (onTransition) {
      if (external) {
        onTransition();
      } else if (href && href.startsWith('#')) {
        e.preventDefault();
        onTransition(() => {
          const target = document.querySelector(href);
          if (target) target.scrollIntoView({ behavior: 'auto' });
        });
      }
    }
    if (onClick) onClick(e);
  };

  const handleButtonClick = (e) => {
    if (type === 'submit') {
      if (onTransition) onTransition();
      if (onClick) onClick(e);
      return;
    }
    if (onTransition) {
      onTransition(() => {
        if (onClick) onClick(e);
      });
    } else if (onClick) {
      onClick(e);
    }
  };

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={handleLinkClick}
        className={`swiss-btn ${variantClass} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={handleButtonClick}
      className={`swiss-btn ${variantClass} ${disabled ? 'opacity-60 pointer-events-none' : ''} ${className}`}
    >
      {content}
    </button>
  );
}
