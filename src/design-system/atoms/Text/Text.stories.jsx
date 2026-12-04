import Text from './Text'
import Stack from '../Stack/Stack'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl']
const TONES = ['default', 'muted', 'primary', 'success', 'warning', 'danger']

export default {
  title: 'Atoms/Typography/Text',
  component: Text,
  parameters: {
    docs: {
      description: { component: 'Текст.' },
    },
  },
  argTypes: {
    size: { control: 'select', options: SIZES },
    tone: { control: 'select', options: [...TONES, 'inherit'] },
    weight: { control: 'inline-radio', options: ['regular', 'medium', 'semibold', 'bold'] },
    align: { control: 'inline-radio', options: [undefined, 'start', 'center', 'end'] },
    as: { control: 'select', options: ['p', 'span', 'div'] },
  },
  args: { children: 'Швидка бура лисиця перестрибує через ледачого пса', size: 'md', tone: 'default' },
}

export const Playground = {}

export const Sizes = {
  render: (args) => (
    <Stack gap={2}>
      {SIZES.map((size) => (
        <Text key={size} {...args} size={size}>
          {size}: {args.children}
        </Text>
      ))}
    </Stack>
  ),
}

export const Tones = {
  render: (args) => (
    <Stack gap={1}>
      {TONES.map((tone) => (
        <Text key={tone} {...args} tone={tone}>
          {tone}
        </Text>
      ))}
    </Stack>
  ),
}
