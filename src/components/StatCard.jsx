import { Icon } from './Icons'
import './StatCard.css'

export function StatCard({ icon, value, label }) {
  return (
    <div className="stat-card">
      <span className="stat-card__icon" aria-hidden="true">
        <Icon name={icon} size={20} />
      </span>
      <span className="stat-card__value">{value}</span>
      <span className="stat-card__label">{label}</span>
    </div>
  )
}
