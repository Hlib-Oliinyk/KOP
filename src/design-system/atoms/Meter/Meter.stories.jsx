import Meter from './Meter'
import Stack from '../Stack/Stack'

const TONES = ['primary', 'success', 'warning', 'danger']

export default {
  title: 'Atoms/Feedback/Meter',
  component: Meter,
  parameters: {
    docs: {
      description: { component: 'Шкала значення.' },
    },
  },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100 } },
    tone: { control: 'inline-radio', options: TONES },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
  },
  args: { value: 60, max: 100, tone: 'primary', size: 'md', label: 'Заповненість' },
}

export const Playground = {}

export const Tones = {
  render: (args) => (
    <Stack gap={3}>
      {TONES.map((tone, index) => (
        <Meter key={tone} {...args} tone={tone} value={25 * (index + 1)} />
      ))}
    </Stack>
  ),
}
