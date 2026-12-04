import { fn } from 'storybook/test'
import Button from './Button'
import Icon from '../Icon/Icon'
import Stack from '../Stack/Stack'

const VARIANTS = ['primary', 'secondary', 'ghost', 'danger']
const SIZES = ['sm', 'md', 'lg']

export default {
  title: 'Atoms/Button',
  component: Button,
  parameters: {
    docs: {
      description: { component: 'Кнопка з варіантами, розмірами та станами.' },
    },
  },
  argTypes: {
    variant: { control: 'inline-radio', options: VARIANTS },
    size: { control: 'inline-radio', options: SIZES },
    shape: { control: 'inline-radio', options: ['rounded', 'pill'] },
    pressed: { control: 'boolean' },
    disabled: { control: 'boolean' },
    startIcon: { control: false },
    as: { control: false },
  },
  args: {
    children: 'Зберегти',
    variant: 'secondary',
    size: 'md',
    shape: 'rounded',
    onClick: fn(),
  },
}

export const Playground = {}

export const Variants = {
  render: (args) => (
    <Stack direction="row" gap={2} wrap>
      {VARIANTS.map((variant) => (
        <Button key={variant} {...args} variant={variant}>
          {variant}
        </Button>
      ))}
    </Stack>
  ),
}

export const Sizes = {
  render: (args) => (
    <Stack direction="row" gap={2} align="center">
      {SIZES.map((size) => (
        <Button key={size} {...args} size={size}>
          Розмір {size}
        </Button>
      ))}
    </Stack>
  ),
}

export const WithIcon = {
  args: { startIcon: <Icon name="plus" size="sm" />, children: 'Додати', variant: 'primary' },
}

export const IconOnly = {
  args: { iconOnly: true, variant: 'ghost', shape: 'pill', 'aria-label': 'В обране', children: <Icon name="star" /> },
}

export const Pressed = {
  args: { pressed: true, shape: 'pill', startIcon: <Icon name="star" filled tone="warning" />, children: 'В обраному' },
}

export const Disabled = {
  args: { disabled: true },
}

export const AsLink = {
  args: { as: 'a', href: '#', children: 'Посилання-кнопка' },
}
