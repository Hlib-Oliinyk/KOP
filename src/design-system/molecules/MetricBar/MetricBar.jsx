import Meter from '../../atoms/Meter/Meter'
import Text from '../../atoms/Text/Text'
import './MetricBar.css'

function MetricBar({ label, value, max, tone = 'primary' }) {
  return (
    <div className="ds-metric-bar">
      <Text as="span" tone="muted">
        {label}
      </Text>
      <Text as="span" weight="semibold" align="end" numeric>
        {value}
      </Text>
      {max !== undefined && <Meter value={value} max={max} tone={tone} label={label} />}
    </div>
  )
}

export default MetricBar
