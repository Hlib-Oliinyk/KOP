import { Grid, Stack, StatusMessage } from '../../design-system'
import { useGetPokemonDetailsQuery } from '../../store/pokeApi'
import ErrorState from '../status/ErrorState'
import NotFoundState from '../status/NotFoundState'
import PokemonHero from './PokemonHero'
import PokemonStats from './PokemonStats'
import PokemonAbilities from './PokemonAbilities'
import PokemonEvolutions from './PokemonEvolutions'

const NOT_FOUND_STATUS = 404

function PokemonDetails({ id }) {
  const { currentData: pokemon, isError, error, refetch } = useGetPokemonDetailsQuery(id)

  if (isError && error.status === NOT_FOUND_STATUS) {
    return <NotFoundState title="Покемона не знайдено" message={`Покемона з id ${id} не існує.`} />
  }
  if (isError) return <ErrorState message={error.message} onRetry={refetch} />
  if (!pokemon) return <StatusMessage variant="loading" message="Завантаження покемона..." />

  return (
    <Stack as="article" gap={4}>
      <title>{`${pokemon.name} — Pokemon Dashboard`}</title>
      <PokemonHero pokemon={pokemon} />
      <Grid minItemWidth="lg" gap={4}>
        <PokemonStats stats={pokemon.stats} />
        <PokemonAbilities abilities={pokemon.abilities} />
      </Grid>
      <PokemonEvolutions stages={pokemon.evolutions} />
    </Stack>
  )
}

export default PokemonDetails
