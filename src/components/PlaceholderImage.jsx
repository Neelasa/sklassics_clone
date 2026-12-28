import { Icon } from './Icons'
import './PlaceholderImage.css'

export function PlaceholderImage({
  icon,
  label,
  theme,
  image,
  onError
}) {
  // If an image URL is provided, render an <img> tag
  if (image) {
    return (
      <img
        src={image}
        alt={label || 'Placeholder'}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
        }}
        loading="lazy"
        onError={onError}
      />
    )
  }

  const style = {
    '--ph-from': theme.from,
    '--ph-mid': theme.mid,
    '--ph-to': theme.to,
    '--ph-accent': theme.accent,
  }

  return (
    <div className="placeholder-media" style={style} aria-label={label}>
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
