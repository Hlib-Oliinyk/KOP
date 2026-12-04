import { cx } from '../../utils/cx'
import './Text.css'

function Text({
  as: Component = 'p',
  size = 'md',
  tone = 'default',
  weight = 'regular',
  align,
  numeric = false,
  children,
  ...props
}) {
  return (
    <Component
      {...props}
      className={cx(
        'ds-text',
        `ds-text--${size}`,
        `ds-text--tone-${tone}`,
        `ds-text--weight-${weight}`,
        align && `ds-text--align-${align}`,
        numeric && 'ds-text--numeric',
      )}
    >
      {children}
    </Component>
  )
}

export default Text
