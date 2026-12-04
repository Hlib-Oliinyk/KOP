import DescriptionList from './DescriptionList'

const items = [
  { label: 'Зріст', value: '1.8 м' },
  { label: 'Вага', value: '72 кг' },
  { label: 'Вік', value: 34 },
]

export default {
  title: 'Molecules/DescriptionList',
  component: DescriptionList,
  parameters: {
    docs: { description: { component: 'Список пар: назва і значення.' } },
  },
  argTypes: { direction: { control: 'inline-radio', options: ['row', 'column'] } },
  args: { items, direction: 'row' },
}

export const Row = {}

export const Column = { args: { direction: 'column' } }
