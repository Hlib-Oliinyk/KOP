import { cx } from '../../utils/cx'
import './Card.css'

function Card({
  as: Component = 'div',
  variant = 'surface',
  tone = 'default',
  padding = 'md',
  interactive = false,
  selected = false,
  children,
  ...props
}) {
  return (
    <Component
      {...props}
      className={cx(
        'ds-card',
        `ds-card--${variant}`,
        `ds-card--tone-${tone}`,
        `ds-card--padding-${padding}`,
        interactive && 'ds-card--interactive',
        selected && 'ds-card--selected',
      )}
    >
      {children}
    </Component>
  )
}

export default Card
