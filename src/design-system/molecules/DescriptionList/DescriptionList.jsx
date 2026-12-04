import { cx } from '../../utils/cx'
import './DescriptionList.css'

function DescriptionList({ items, direction = 'row' }) {
  return (
    <dl className={cx('ds-description-list', `ds-description-list--${direction}`)}>
      {items.map((item) => (
        <div key={item.label} className="ds-description-list__item">
          <dt className="ds-description-list__term">{item.label}</dt>
          <dd className="ds-description-list__details">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default DescriptionList
