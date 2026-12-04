import { fn } from 'storybook/test'
import Select from './Select'

const options = [
  { value: '', label: 'Усі категорії' },
  { value: 'books', label: 'Книги' },
  { value: 'music', label: 'Музика' },
  { value: 'games', label: 'Ігри', disabled: true },
]

export default {
  title: 'Atoms/Forms/Select',
  component: Select,
  parameters: {
    docs: {
      description: { component: 'Список вибору.' },
    },
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
  args: { options, size: 'md', 'aria-label': 'Категорія', onChange: fn() },
}

export const Playground = {}

export const Invalid = { args: { invalid: true } }

export const Disabled = { args: { disabled: true } }
