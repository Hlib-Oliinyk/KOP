import { fn } from 'storybook/test'
import Input from './Input'

export default {
  title: 'Atoms/Forms/Input',
  component: Input,
  parameters: {
    docs: {
      description: { component: 'Текстове поле.' },
    },
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
  args: { placeholder: 'Введіть текст', size: 'md', 'aria-label': 'Поле', onChange: fn() },
}

export const Playground = {}

export const Filled = { args: { defaultValue: 'Значення' } }

export const Invalid = { args: { invalid: true, defaultValue: 'Помилка' } }

export const Disabled = { args: { disabled: true, defaultValue: 'Недоступно' } }
