import { Badge, Stack } from '../../design-system'
import { getTypeColor, getTypeTextColor } from '../../theme/pokemonTypeColors'

function TypeBadges({ types }) {
  return (
    <Stack as="span" direction="row" gap={1} wrap>
      {types.map((type) => (
        <Badge key={type} variant="solid" color={getTypeColor(type)} textColor={getTypeTextColor(type)}>
          {type}
        </Badge>
      ))}
    </Stack>
  )
}

export default TypeBadges
