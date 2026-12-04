import Divider from './Divider'
import Stack from '../Stack/Stack'
import Text from '../Text/Text'

export default {
  title: 'Atoms/Divider',
  component: Divider,
  parameters: {
    docs: { description: { component: 'Розділювач між блоками.' } },
  },
}

export const Default = {
  render: () => (
    <Stack gap={2}>
      <Text>Перший блок</Text>
      <Divider />
      <Text>Другий блок</Text>
    </Stack>
  ),
}
