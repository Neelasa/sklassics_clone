import { useState, useEffect } from 'react'
import { Icon } from './Icons'
import './PlaceholderImage.css'

const DEFAULT_THEME = {
  from: '#2a0e13',
  mid: '#1a1018',
  to: '#0e1825',
  accent: '#eb4747',
}

export function PlaceholderImage({
  icon = 'sparkles',
  label = 'Preview',
  theme,
  image,
  className = '',
  imageClassName = '',
  loading = 'lazy',
}) {
  const [hasError, setHasError] = useState(false)

  // Reset error state when the image source changes.
  useEffect(() => {
    setHasError(false)
  }, [image])

  if (image && !hasError) {
    return (
      <img
        src={image}
        alt={label || 'Preview'}
        className={`${className} ${imageClassName}`.trim() || undefined}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
        }}
        loading={loading}
        decoding="async"
        onError={() => setHasError(true)}
      />
    )
  }

  const palette = theme || DEFAULT_THEME
  const style = {
    '--ph-from': palette.from || DEFAULT_THEME.from,
    '--ph-mid': palette.mid || DEFAULT_THEME.mid,
    '--ph-to': palette.to || DEFAULT_THEME.to,
    '--ph-accent': palette.accent || DEFAULT_THEME.accent,
  }

  return (
    <div
      className={`placeholder-media ${className}`.trim()}
      style={style}
      role="img"
      aria-label={label}
    >
      <div className="placeholder-media__grid" />
      <div className="placeholder-media__glow" />
      <div className="placeholder-media__center">
        <span className="placeholder-media__icon">
          <Icon name={icon} size={38} strokeWidth={1.4} />
        </span>
        <span className="placeholder-media__label">{label}</span>
      </div>
    </div>
  )
}
