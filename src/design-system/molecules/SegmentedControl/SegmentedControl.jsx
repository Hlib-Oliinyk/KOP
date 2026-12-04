import { cx } from '../../utils/cx'
import './SegmentedControl.css'

function SegmentedControl({ options, value, onChange, label, size = 'sm' }) {
  return (
    <div className={cx('ds-segmented', `ds-segmented--${size}`)} role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className="ds-segmented__option"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

export default SegmentedControl
