import Avatar from './Avatar'
import Stack from '../Stack/Stack'

const SAMPLE_IMAGE =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="9" r="4" fill="gray"/><path d="M4 21c1-5 15-5 16 0" fill="gray"/></svg>'

export default {
  title: 'Atoms/Avatar',
  component: Avatar,
  parameters: {
    docs: {
      description: { component: 'Зображення фіксованого розміру.' },
    },
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg', 'xl'] },
  },
  args: { src: SAMPLE_IMAGE, alt: 'Аватар', size: 'md', framed: true },
}

export const Playground = {}

export const Sizes = {
  render: (args) => (
    <Stack direction="row" gap={3} align="end">
      {['sm', 'md', 'lg', 'xl'].map((size) => (
        <Avatar key={size} {...args} size={size} />
      ))}
    </Stack>
  ),
}
