import Card from '../../atoms/Card/Card'
import Heading from '../../atoms/Heading/Heading'
import Spinner from '../../atoms/Spinner/Spinner'
import Stack from '../../atoms/Stack/Stack'
import Text from '../../atoms/Text/Text'

const ROLE_BY_VARIANT = {
  loading: 'status',
  error: 'alert',
}

function StatusMessage({ variant = 'empty', title, titleLevel = 2, message, action }) {
  const isError = variant === 'error'

  return (
    <Card tone={isError ? 'danger' : 'default'} padding="lg" role={ROLE_BY_VARIANT[variant]}>
      <Stack gap={3} align="center">
        {variant === 'loading' && <Spinner />}
        {title && (
          <Heading level={titleLevel} size="md">
            {title}
          </Heading>
        )}
        {message && (
          <Text tone={isError ? 'danger' : 'muted'} align="center">
            {message}
          </Text>
        )}
        {action}
      </Stack>
    </Card>
  )
}

export default StatusMessage
