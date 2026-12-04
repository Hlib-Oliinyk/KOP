import TextLink from './TextLink'
import Icon from '../Icon/Icon'

export default {
  title: 'Atoms/Typography/TextLink',
  component: TextLink,
  parameters: {
    docs: {
      description: { component: 'Текстове посилання.' },
    },
  },
  argTypes: {
    tone: { control: 'inline-radio', options: ['inherit', 'primary'] },
    underline: { control: 'inline-radio', options: ['hover', 'always', 'none'] },
    as: { control: false },
    startIcon: { control: false },
  },
  args: { href: '#', children: 'Детальніше', tone: 'primary', underline: 'hover' },
}

export const Playground = {}

export const Inherit = { args: { tone: 'inherit' } }

export const WithIcon = {
  args: { startIcon: <Icon name="arrow-left" size="sm" />, children: 'Назад до списку' },
}
