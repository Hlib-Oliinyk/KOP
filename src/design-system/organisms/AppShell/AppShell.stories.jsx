import AppShell from './AppShell'
import Button from '../../atoms/Button/Button'
import Heading from '../../atoms/Heading/Heading'
import Text from '../../atoms/Text/Text'
import Stack from '../../atoms/Stack/Stack'
import Panel from '../../molecules/Panel/Panel'

export default {
  title: 'Organisms/AppShell',
  component: AppShell,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: { component: 'Каркас сторінки: шапка і контент.' },
    },
  },
  argTypes: { brand: { control: false }, actions: { control: false }, children: { control: false } },
  args: {
    brand: (
      <Text as="span" size="2xl" weight="bold">
        Acme Admin
      </Text>
    ),
    actions: (
      <Button size="sm" shape="pill">
        Темна тема
      </Button>
    ),
    children: (
      <Stack gap={6}>
        <Heading level={1}>Огляд</Heading>
        <Panel title="Віджет">
          <Text>Вміст сторінки</Text>
        </Panel>
      </Stack>
    ),
  },
}

export const Default = {}
