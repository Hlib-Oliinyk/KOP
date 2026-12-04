import { cx } from '../../utils/cx'
import './Stack.css'

function Stack({
  as: Component = 'div',
  direction = 'column',
  gap = 3,
  align,
  justify,
  wrap = false,
  grow = false,
  busy = false,
  children,
  ...props
}) {
  return (
    <Component
      {...props}
      aria-busy={busy || undefined}
      className={cx(
        'ds-stack',
        `ds-stack--${direction}`,
        `ds-gap-${gap}`,
        align && `ds-stack--align-${align}`,
        justify && `ds-stack--justify-${justify}`,
        wrap && 'ds-stack--wrap',
        grow && 'ds-stack--grow',
        busy && 'ds-stack--busy',
      )}
    >
      {children}
    </Component>
  )
}

export default Stack
