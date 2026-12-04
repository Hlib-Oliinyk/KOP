import { cx } from '../../utils/cx'
import './Grid.css'

function Grid({ as: Component = 'div', minItemWidth = 'md', gap = 3, stretch = true, children, ...props }) {
  return (
    <Component
      {...props}
      className={cx(
        'ds-grid',
        `ds-grid--min-${minItemWidth}`,
        stretch ? 'ds-grid--stretch' : 'ds-grid--fill',
        `ds-gap-${gap}`,
      )}
    >
      {children}
    </Component>
  )
}

export default Grid
