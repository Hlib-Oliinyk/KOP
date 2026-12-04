import { cx } from '../../utils/cx'
import './List.css'

function List({ as: Component = 'ul', items, getKey, renderItem, direction = 'column', gap = 2, divided = false, ...props }) {
  return (
    <Component
      {...props}
      className={cx('ds-list', `ds-list--${direction}`, `ds-gap-${gap}`, divided && 'ds-list--divided')}
    >
      {items.map((item, index) => (
        <li key={getKey(item, index)} className="ds-list__item">
          {renderItem(item, index)}
        </li>
      ))}
    </Component>
  )
}

export default List
