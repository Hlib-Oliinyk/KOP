import { cx } from '../../utils/cx'
import '../../styles/control.css'

function Input({ size = 'md', invalid = false, ...props }) {
  return (
    <input
      {...props}
      aria-invalid={invalid || undefined}
      className={cx('ds-control', `ds-control--${size}`)}
    />
  )
}

export default Input
