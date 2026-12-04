import Badge from './Badge'
import Stack from '../Stack/Stack'

const TONES = ['neutral', 'primary', 'success', 'warning', 'danger']
const VARIANTS = ['solid', 'soft', 'outline']

export default {
  title: 'Atoms/Badge',
  component: Badge,
  parameters: {
    docs: {
      description: { component: 'Мітка статусу або категорії.' },
    },
  },
  argTypes: {
    tone: { control: 'inline-radio', options: TONES },
    variant: { control: 'inline-radio', options: VARIANTS },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
  },
  args: { children: 'Активний', tone: 'primary', variant: 'soft', size: 'md' },
}

export const Playground = {}

export const Matrix = {
  render: (args) => (
    <Stack gap={2}>
      {VARIANTS.map((variant) => (
        <Stack key={variant} direction="row" gap={2}>
          {TONES.map((tone) => (
            <Badge key={tone} {...args} tone={tone} variant={variant}>
              {tone}
            </Badge>
          ))}
        </Stack>
      ))}
    </Stack>
  ),
}

export const Small = {
  args: { size: 'sm', variant: 'outline', tone: 'neutral', children: 'прихована' },
}

export const CustomColor = {
  args: { variant: 'solid', color: 'var(--color-chart-4)', children: 'Категорія' },
}
