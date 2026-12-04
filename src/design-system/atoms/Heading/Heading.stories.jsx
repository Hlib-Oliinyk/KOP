import Heading from './Heading'
import Stack from '../Stack/Stack'

export default {
  title: 'Atoms/Typography/Heading',
  component: Heading,
  parameters: {
    docs: {
      description: { component: 'Заголовок від h1 до h6.' },
    },
  },
  argTypes: {
    level: { control: 'select', options: [1, 2, 3, 4, 5, 6] },
    size: { control: 'inline-radio', options: [undefined, 'sm', 'md', 'lg', 'xl'] },
  },
  args: { level: 2, children: 'Заголовок секції' },
}

export const Playground = {}

export const Scale = {
  render: () => (
    <Stack gap={3}>
      <Heading level={1} size="xl">
        xl: заголовок сторінки деталей
      </Heading>
      <Heading level={1}>lg: заголовок сторінки</Heading>
      <Heading level={2}>md: заголовок стану</Heading>
      <Heading level={3}>sm: заголовок панелі</Heading>
    </Stack>
  ),
}
