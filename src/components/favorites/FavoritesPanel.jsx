import { Link } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { Avatar, Button, Card, Grid, MediaItem, Panel, Text, TextLink } from '../../design-system'
import FavoriteButton from './FavoriteButton'
import TypeBadges from '../pokemon/TypeBadges'
import { clearFavorites, selectFavorites } from '../../store/favoritesSlice'
import { getSpriteUrl } from '../../api/pokeApiUrls'
import { getPokemonPath } from '../../routes/paths'

function FavoritesPanel() {
  const favorites = useSelector(selectFavorites)
  const dispatch = useDispatch()

  return (
    <Panel
      title={`Обране (${favorites.length})`}
      actions={
        favorites.length > 0 && (
          <Button size="sm" onClick={() => dispatch(clearFavorites())}>
            Очистити
          </Button>
        )
      }
    >
      {favorites.length === 0 ? (
        <Text size="sm" tone="muted">
          Натисніть на зірочку біля покемона, щоб додати його в обране
        </Text>
      ) : (
        <Grid as="ul" minItemWidth="sm" gap={2} stretch={false}>
          {favorites.map((pokemon) => (
            <Card key={pokemon.id} as="li" variant="outline" padding="sm">
              <MediaItem
                media={<Avatar src={getSpriteUrl(pokemon.id)} size="sm" />}
                title={
                  <Text as="span" weight="semibold">
                    <TextLink as={Link} to={getPokemonPath(pokemon.id)}>
                      {pokemon.name}
                    </TextLink>
                  </Text>
                }
                description={<TypeBadges types={pokemon.types} />}
                actions={<FavoriteButton pokemon={pokemon} />}
              />
            </Card>
          ))}
        </Grid>
      )}
    </Panel>
  )
}

export default FavoritesPanel
