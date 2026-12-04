import Grid from './Grid'
import Card from '../Card/Card'
import Text from '../Text/Text'

export default {
  title: 'Atoms/Layout/Grid',
  component: Grid,
  parameters: {
    docs: {
      description: { component: 'Адаптивна сітка.' },
    },
  },
  argTypes: {
    minItemWidth: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    gap: { control: 'select', options: [0, 1, 2, 3, 4, 6, 8] },
    as: { control: false },
  },
  args: { minItemWidth: 'sm', gap: 3, stretch: true, count: 4 },
  render: ({ count, ...args }) => (
    <Grid {...args}>
      {Array.from({ length: count }, (_, index) => (
        <Card key={index}>
          <Text>Елемент {index + 1}</Text>
        </Card>
      ))}
    </Grid>
  ),
}

export const Stretch = {}

export const Fill = { args: { stretch: false, count: 2 } }

export const Large = { args: { minItemWidth: 'lg', count: 2 } }
