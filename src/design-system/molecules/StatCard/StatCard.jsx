import Card from '../../atoms/Card/Card'
import Stack from '../../atoms/Stack/Stack'
import Text from '../../atoms/Text/Text'

const TONE_BY_TREND = {
  up: 'success',
  down: 'danger',
  neutral: 'muted',
}

function StatCard({ label, value, caption, trend = 'neutral' }) {
  return (
    <Card padding="md">
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          {label}
        </Text>
        <Text size="3xl" weight="semibold" numeric>
          {value}
        </Text>
        {caption && (
          <Text size="sm" tone={TONE_BY_TREND[trend]}>
            {caption}
          </Text>
        )}
      </Stack>
    </Card>
  )
}

export default StatCard
