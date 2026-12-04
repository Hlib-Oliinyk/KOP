import Stack from './Stack'
import Card from '../Card/Card'
import Text from '../Text/Text'

const items = ['Один', 'Два', 'Три']

export default {
  title: 'Atoms/Layout/Stack',
  component: Stack,
  parameters: {
    docs: {
      description: { component: 'Flex-розкладка з відступами.' },
    },
  },
  argTypes: {
    direction: { control: 'inline-radio', options: ['row', 'column'] },
    gap: { control: 'select', options: [0, 1, 2, 3, 4, 6, 8] },
    align: { control: 'select', options: [undefined, 'start', 'center', 'end', 'baseline'] },
    justify: { control: 'select', options: [undefined, 'start', 'center', 'end', 'between'] },
    as: { control: false },
  },
  args: { direction: 'row', gap: 3, wrap: false, busy: false },
  render: (args) => (
    <Stack {...args}>
      {items.map((item) => (
        <Card key={item} padding="sm">
          <Text>{item}</Text>
        </Card>
      ))}
    </Stack>
  ),
}

export const Row = {}

export const Column = { args: { direction: 'column' } }

export const SpaceBetween = { args: { justify: 'between' } }

export const Busy = { args: { busy: true } }
