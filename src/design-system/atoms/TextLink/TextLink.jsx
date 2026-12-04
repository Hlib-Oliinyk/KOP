import { cx } from '../../utils/cx'
import './TextLink.css'

function TextLink({ as: Component = 'a', tone = 'inherit', underline = 'hover', startIcon, children, ...props }) {
  return (
    <Component
      {...props}
      className={cx(
        'ds-link',
        `ds-link--${tone}`,
        `ds-link--underline-${underline}`,
        startIcon && 'ds-link--with-icon',
      )}
    >
      {startIcon}
      {children}
    </Component>
  )
}

export default TextLink
