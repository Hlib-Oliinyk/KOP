import { cx } from '../../utils/cx'
import './Button.css'

function Button({
  as: Component = 'button',
  variant = 'secondary',
  size = 'md',
  shape = 'rounded',
  iconOnly = false,
  pressed,
  startIcon,
  children,
  ...props
}) {
  return (
    <Component
      type={Component === 'button' ? 'button' : undefined}
      {...props}
      aria-pressed={pressed}
      className={cx(
        'ds-button',
        `ds-button--${variant}`,
        `ds-button--${size}`,
        `ds-button--${shape}`,
        iconOnly && 'ds-button--icon-only',
      )}
    >
      {startIcon}
      {children}
    </Component>
  )
}

export default Button
