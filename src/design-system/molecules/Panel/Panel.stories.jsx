import Panel from './Panel'
import Button from '../../atoms/Button/Button'
import Text from '../../atoms/Text/Text'

export default {
  title: 'Molecules/Panel',
  component: Panel,
  parameters: {
    docs: {
      description: { component: 'Картка із заголовком і діями.' },
    },
  },
  argTypes: {
    titleLevel: { control: 'select', options: [2, 3, 4] },
    padding: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    actions: { control: false },
    as: { control: false },
  },
  args: { title: 'Останні замовлення', children: <Text>Вміст панелі</Text> },
}

export const Default = {}

export const WithDescription = { args: { description: 'Оновлюється щохвилини' } }

export const WithActions = {
  args: {
    description: 'Оновлюється щохвилини',
    actions: <Button size="sm">Оновити</Button>,
  },
}
