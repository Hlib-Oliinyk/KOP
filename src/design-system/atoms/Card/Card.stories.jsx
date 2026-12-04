import Card from './Card'
import Stack from '../Stack/Stack'
import Text from '../Text/Text'

export default {
  title: 'Atoms/Card',
  component: Card,
  parameters: {
    docs: {
      description: { component: 'Контейнер для вмісту.' },
    },
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['surface', 'outline'] },
    tone: { control: 'inline-radio', options: ['default', 'danger'] },
    padding: { control: 'inline-radio', options: ['none', 'sm', 'md', 'lg'] },
    as: { control: false },
  },
  args: { variant: 'surface', tone: 'default', padding: 'md', children: <Text>Вміст картки</Text> },
}

export const Playground = {}

export const States = {
  render: (args) => (
    <Stack direction="row" gap={3} wrap>
      <Card {...args}>
        <Text>Звичайна</Text>
      </Card>
      <Card {...args} variant="outline">
        <Text>Outline</Text>
      </Card>
      <Card {...args} as="a" href="#" interactive>
        <Text tone="inherit">Інтерактивна</Text>
      </Card>
      <Card {...args} interactive selected>
        <Text>Обрана</Text>
      </Card>
      <Card {...args} tone="danger">
        <Text tone="danger">Помилка</Text>
      </Card>
    </Stack>
  ),
}
