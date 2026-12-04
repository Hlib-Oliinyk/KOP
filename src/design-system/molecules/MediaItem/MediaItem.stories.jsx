import MediaItem from './MediaItem'
import Avatar from '../../atoms/Avatar/Avatar'
import Badge from '../../atoms/Badge/Badge'
import Button from '../../atoms/Button/Button'
import Icon from '../../atoms/Icon/Icon'
import Text from '../../atoms/Text/Text'

const SAMPLE_IMAGE =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="9" r="4" fill="gray"/><path d="M4 21c1-5 15-5 16 0" fill="gray"/></svg>'

export default {
  title: 'Molecules/MediaItem',
  component: MediaItem,
  parameters: {
    docs: {
      description: { component: 'Елемент списку: зображення, текст, дії.' },
    },
  },
  argTypes: {
    media: { control: false },
    title: { control: false },
    description: { control: false },
    actions: { control: false },
  },
  args: {
    title: <Text weight="semibold">Олена Коваль</Text>,
    description: (
      <Text size="xs" tone="muted">
        Дизайнерка, Київ
      </Text>
    ),
  },
}

export const TextOnly = {}

export const WithMedia = { args: { media: <Avatar src={SAMPLE_IMAGE} size="sm" framed /> } }

export const WithActions = {
  args: {
    media: <Avatar src={SAMPLE_IMAGE} size="sm" framed />,
    actions: (
      <>
        <Badge tone="success">онлайн</Badge>
        <Button variant="ghost" size="sm" iconOnly aria-label="В обране">
          <Icon name="star" />
        </Button>
      </>
    ),
  },
}
