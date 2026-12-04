import { Link } from 'react-router'
import { Button, StatusMessage } from '../../design-system'
import { HOME_PATH } from '../../routes/paths'

function NotFoundState({ title, message }) {
  return (
    <StatusMessage
      variant="empty"
      title={title}
      titleLevel={1}
      message={message}
      action={
        <Button as={Link} to={HOME_PATH}>
          На головну
        </Button>
      }
    />
  )
}

export default NotFoundState
