import VisuallyHidden from './VisuallyHidden'
import Button from '../Button/Button'
import Icon from '../Icon/Icon'

export default {
  title: 'Atoms/VisuallyHidden',
  component: VisuallyHidden,
  parameters: {
    docs: {
      description: { component: 'Текст лише для скрінрідерів.' },
    },
  },
}

export const InsideIconButton = {
  render: () => (
    <Button iconOnly>
      <Icon name="plus" />
      <VisuallyHidden>Додати елемент</VisuallyHidden>
    </Button>
  ),
}
