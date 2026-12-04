import { cx } from '../../utils/cx'
import './Badge.css'

function Badge({ tone = 'neutral', variant = 'soft', size = 'md', color, textColor, children, ...props }) {
  const customColors = color || textColor ? { '--badge-accent': color, '--badge-on-accent': textColor } : undefined

  return (
    <span
      {...props}
      style={customColors}
      className={cx('ds-badge', `ds-badge--${tone}`, `ds-badge--${variant}`, `ds-badge--${size}`)}
    >
      {children}
    </span>
  )
}

export default Badge
