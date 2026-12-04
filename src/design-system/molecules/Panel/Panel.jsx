import Card from '../../atoms/Card/Card'
import Heading from '../../atoms/Heading/Heading'
import Stack from '../../atoms/Stack/Stack'
import Text from '../../atoms/Text/Text'

function Panel({ as = 'section', title, titleLevel = 2, description, actions, padding = 'md', children, ...props }) {
  const hasHeader = Boolean(title || description || actions)

  return (
    <Card as={as} padding={padding} {...props}>
      <Stack gap={3}>
        {hasHeader && (
          <Stack direction="row" gap={3} align="center" justify="between" wrap>
            <Stack gap={1}>
              {title && (
                <Heading level={titleLevel} size="sm">
                  {title}
                </Heading>
              )}
              {description && (
                <Text size="xs" tone="muted">
                  {description}
                </Text>
              )}
            </Stack>
            {actions}
          </Stack>
        )}
        {children}
      </Stack>
    </Card>
  )
}

export default Panel
