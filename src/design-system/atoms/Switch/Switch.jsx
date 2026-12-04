import { cx } from '../../utils/cx'
import './Switch.css'

function Switch({ label, checked, onChange, disabled = false, ...props }) {
  return (
    <label className={cx('ds-switch', disabled && 'ds-switch--disabled')}>
      <input
        {...props}
        type="checkbox"
        role="switch"
        className="ds-switch__input"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
      />
      <span className="ds-switch__track" aria-hidden="true" />
      <span className="ds-switch__label">{label}</span>
    </label>
  )
}

export default Switch
