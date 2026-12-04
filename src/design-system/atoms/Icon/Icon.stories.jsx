import Icon from './Icon'
import Stack from '../Stack/Stack'
import Text from '../Text/Text'
import { ICON_PATHS } from './iconPaths'

const NAMES = Object.keys(ICON_PATHS)
const TONES = ['current', 'muted', 'primary', 'success', 'warning', 'danger']

export default {
  title: 'Atoms/Icon',
  component: Icon,
  parameters: {
    docs: {
      description: { component: 'SVG-іконка.' },
    },
  },
  argTypes: {
    name: { control: 'select', options: NAMES },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    tone: { control: 'inline-radio', options: TONES },
  },
  args: { name: 'star', size: 'lg', tone: 'current', filled: false },
}

export const Playground = {}

export const Gallery = {
  render: (args) => (
    <Stack direction="row" gap={6} wrap>
      {NAMES.map((name) => (
        <Stack key={name} gap={1} align="center">
          <Icon {...args} name={name} />
          <Text size="xs" tone="muted">
            {name}
          </Text>
        </Stack>
      ))}
    </Stack>
  ),
}

export const Tones = {
  render: (args) => (
    <Stack direction="row" gap={3}>
      {TONES.map((tone) => (
        <Icon key={tone} {...args} tone={tone} filled />
      ))}
    </Stack>
  ),
}
