import MetricBar from './MetricBar'
import Stack from '../../atoms/Stack/Stack'
import Divider from '../../atoms/Divider/Divider'

export default {
  title: 'Molecules/MetricBar',
  component: MetricBar,
  parameters: {
    docs: {
      description: { component: 'Назва, значення і шкала.' },
    },
  },
  argTypes: { tone: { control: 'inline-radio', options: ['primary', 'success', 'warning', 'danger'] } },
  args: { label: 'Швидкість', value: 72, max: 100, tone: 'primary' },
}

export const Default = {}

export const Group = {
  render: () => (
    <Stack gap={2}>
      <MetricBar label="CPU" value={64} max={100} />
      <MetricBar label="Пам'ять" value={82} max={100} tone="warning" />
      <MetricBar label="Диск" value={95} max={100} tone="danger" />
      <Divider />
      <MetricBar label="Разом" value={241} />
    </Stack>
  ),
}
