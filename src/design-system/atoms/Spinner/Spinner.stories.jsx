import Spinner from './Spinner'
import Stack from '../Stack/Stack'

export default {
  title: 'Atoms/Feedback/Spinner',
  component: Spinner,
  parameters: {
    docs: {
      description: { component: 'Індикатор завантаження.' },
    },
  },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  args: { size: 'md', label: 'Завантаження' },
}

export const Playground = {}

export const Sizes = {
  render: () => (
    <Stack direction="row" gap={4} align="center">
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
    </Stack>
  ),
}
