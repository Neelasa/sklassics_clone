const LOGO_SOURCES = {
  nav: '/images/live/logo-CeaCGS1r.png',
  footer: '/images/live/logo_footer-A4_yX15d.png',
}

export function Logo({ height = 40, variant = 'nav', className = '' }) {
  return (
    <img
      src={LOGO_SOURCES[variant] || LOGO_SOURCES.nav}
      alt="Sklassics"
      height={height}
      className={className || undefined}
      style={{
        height,
        width: 'auto',
        maxWidth: '100%',
        objectFit: 'contain',
      }}
      decoding="async"
    />
  )
}
