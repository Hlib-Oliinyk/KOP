import List from './List'
import Text from '../Text/Text'

const fruits = ['Яблуко', 'Груша', 'Слива', 'Вишня']

export default {
  title: 'Atoms/Layout/List',
  component: List,
  parameters: {
    docs: {
      description: { component: 'Список елементів.' },
    },
  },
  argTypes: {
    as: { control: 'inline-radio', options: ['ul', 'ol'] },
    direction: { control: 'inline-radio', options: ['column', 'row'] },
    gap: { control: 'select', options: [0, 1, 2, 3, 4] },
    items: { control: false },
  },
  args: {
    items: fruits,
    getKey: (item) => item,
    renderItem: (item) => <Text>{item}</Text>,
    divided: false,
    direction: 'column',
    gap: 2,
  },
}

export const Default = {}

export const Divided = { args: { divided: true } }

export const Row = { args: { direction: 'row', gap: 4 } }
