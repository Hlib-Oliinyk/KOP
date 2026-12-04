import { cx } from '../../utils/cx'
import './Meter.css'

function Meter({ value, max = 100, tone = 'primary', size = 'md', label }) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100))

  return (
    <div
      className={cx('ds-meter', `ds-meter--${tone}`, `ds-meter--${size}`)}
      role="meter"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
    >
      <span className="ds-meter__fill" style={{ '--meter-percent': `${percent}%` }} />
    </div>
  )
}

export default Meter
