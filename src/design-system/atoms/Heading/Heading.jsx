import { cx } from '../../utils/cx'
import './Heading.css'

const DEFAULT_SIZE_BY_LEVEL = { 1: 'lg', 2: 'md', 3: 'sm', 4: 'sm', 5: 'sm', 6: 'sm' }

function Heading({ level = 2, size, children, ...props }) {
  const Tag = `h${level}`

  return (
    <Tag {...props} className={cx('ds-heading', `ds-heading--${size ?? DEFAULT_SIZE_BY_LEVEL[level]}`)}>
      {children}
    </Tag>
  )
}

export default Heading
