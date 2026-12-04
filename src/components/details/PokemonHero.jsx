import { useSelector } from 'react-redux'
import { Avatar, Badge, Card, DescriptionList, Heading, Stack, Text } from '../../design-system'
import TypeBadges from '../pokemon/TypeBadges'
import FavoriteButton from '../favorites/FavoriteButton'
import { selectIsNormal } from '../../store/settingsSlice'
import { formatHeight, formatWeight } from '../../utils/units'

function PokemonHero({ pokemon }) {
  const isNormal = useSelector(selectIsNormal)

  const facts = [
    { label: 'Зріст', value: formatHeight(pokemon.height, isNormal) },
    { label: 'Вага', value: formatWeight(pokemon.weight, isNormal) },
    { label: 'Базовий досвід', value: pokemon.baseExperience ?? '—' },
  ]

  return (
    <Card as="section" padding="md">
      <Stack direction="row" gap={6} align="center" wrap>
        {pokemon.image && <Avatar src={pokemon.image} alt={pokemon.name} size="xl" framed loading="eager" />}

        <Stack gap={2} grow>
          <Stack direction="row" gap={2} align="center" justify="between" wrap>
            <Text tone="muted">#{String(pokemon.id).padStart(4, '0')}</Text>
            <FavoriteButton pokemon={pokemon} withLabel />
          </Stack>
          <Heading level={1} size="xl">
            {pokemon.name}
          </Heading>
          {pokemon.genus && <Text tone="muted">{pokemon.genus}</Text>}

          <Stack direction="row" gap={2} align="center" wrap>
            <TypeBadges types={pokemon.types} />
            {pokemon.isLegendary && <Badge tone="warning">Легендарний</Badge>}
            {pokemon.isMythical && <Badge tone="warning">Міфічний</Badge>}
          </Stack>

          {pokemon.description && <Text>{pokemon.description}</Text>}

          <DescriptionList items={facts} />
        </Stack>
      </Stack>
    </Card>
  )
}

export default PokemonHero
