import { Link } from 'react-router'
import { useSelector } from 'react-redux'
import { List, MediaItem, Text, TextLink } from '../../design-system'
import TypeBadges from '../pokemon/TypeBadges'
import FavoriteButton from '../favorites/FavoriteButton'
import { selectIsNormal } from '../../store/settingsSlice'
import { formatHeight, formatWeight } from '../../utils/units'
import { getPokemonPath } from '../../routes/paths'

function PokemonListItems({ pokemons }) {
  const isNormal = useSelector(selectIsNormal)

  if (pokemons.length === 0) {
    return (
      <Text size="sm" tone="muted">
        Немає покемонів цього типу
      </Text>
    )
  }

  return (
    <List
      items={pokemons}
      getKey={(pokemon) => pokemon.id}
      divided
      renderItem={(pokemon) => (
        <MediaItem
          title={
            <TextLink as={Link} to={getPokemonPath(pokemon.id)}>
              <Text as="span" tone="inherit">
                {pokemon.name}
              </Text>
            </TextLink>
          }
          description={
            <Text as="span" size="xs" tone="muted">
              {formatHeight(pokemon.height, isNormal)} · {formatWeight(pokemon.weight, isNormal)}
            </Text>
          }
          actions={
            <>
              <TypeBadges types={pokemon.types} />
              <FavoriteButton pokemon={pokemon} />
            </>
          }
        />
      )}
    />
  )
}

export default PokemonListItems
