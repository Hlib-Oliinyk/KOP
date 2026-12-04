import { cx } from '../../utils/cx'
import '../../styles/control.css'

function Select({ options, size = 'md', invalid = false, ...props }) {
  return (
    <select
      {...props}
      aria-invalid={invalid || undefined}
      className={cx('ds-control', `ds-control--${size}`)}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value} disabled={option.disabled}>
          {option.label}
        </option>
      ))}
    </select>
  )
}

export default Select
