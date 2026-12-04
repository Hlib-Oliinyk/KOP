import Button from '../../atoms/Button/Button'
import Icon from '../../atoms/Icon/Icon'
import './Stepper.css'

function Stepper({
  value,
  onChange,
  min = Number.NEGATIVE_INFINITY,
  max = Number.POSITIVE_INFINITY,
  step = 1,
  label,
  decrementLabel = 'Зменшити',
  incrementLabel = 'Збільшити',
}) {
  return (
    <div className="ds-stepper" role="group" aria-label={label}>
      <Button
        iconOnly
        aria-label={decrementLabel}
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - step))}
      >
        <Icon name="minus" />
      </Button>
      <output className="ds-stepper__value" aria-live="polite">
        {value}
      </output>
      <Button
        iconOnly
        aria-label={incrementLabel}
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + step))}
      >
        <Icon name="plus" />
      </Button>
    </div>
  )
}

export default Stepper
