import { Button, StatusMessage } from '../../design-system'

function ErrorState({ message, onRetry }) {
  return (
    <StatusMessage
      variant="error"
      message={`Помилка: ${message}`}
      action={<Button onClick={onRetry}>Спробувати ще раз</Button>}
    />
  )
}

export default ErrorState
