import { cx } from '../../utils/cx'
import './Spinner.css'

function Spinner({ size = 'md', label }) {
  return (
    <span
      className={cx('ds-spinner', `ds-spinner--${size}`)}
      role={label ? 'status' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  )
}

export default Spinner
