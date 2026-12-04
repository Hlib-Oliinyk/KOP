import { useSelector } from 'react-redux'
import { Grid, Heading, Stack, StatusMessage } from '../design-system'
import { useDebounce } from '../hooks/useDebounce'
import { selectFilters } from '../store/filtersSlice'
import { useGetPokemonsQuery } from '../store/pokeApi'
import { getUniqueTypes } from '../utils/pokemonStats'
import Counter from '../components/Counter'
import Toggle from '../components/Toggle'
import PokemonFilters from '../components/filters/PokemonFilters'
import FavoritesPanel from '../components/favorites/FavoritesPanel'
import PokemonKpis from '../components/kpi/PokemonKpis'
import PokemonCharts from '../components/charts/PokemonCharts'
import PokemonTable from '../components/table/PokemonTable'
import FilteredList from '../components/list/FilteredList'
import ErrorState from '../components/status/ErrorState'

const FILTERS_DEBOUNCE_MS = 400

function DashboardPage() {
  const filters = useSelector(selectFilters)
  const debouncedFilters = useDebounce(filters, FILTERS_DEBOUNCE_MS)
  const { data, isFetching, isError, error, refetch } = useGetPokemonsQuery(debouncedFilters)

  const pokemons = isError ? undefined : data
  const hasData = Boolean(pokemons?.length)
  const isUpdating = isFetching || filters !== debouncedFilters

  const renderStatus = () => {
    if (isError) return <ErrorState message={error.message} onRetry={refetch} />
    if (isFetching && !hasData) return <StatusMessage variant="loading" message="Завантаження покемонів..." />
    if (!hasData) return <StatusMessage variant="empty" message="Нічого не знайдено за цими фільтрами" />
    return null
  }

  return (
    <Stack gap={6}>
      <title>Pokemon Dashboard</title>
      <Heading level={1}>Покемони</Heading>

      {hasData && (
        <Stack busy={isUpdating}>
          <PokemonKpis pokemons={pokemons} />
        </Stack>
      )}

      <Grid as="section" minItemWidth="md" gap={3} aria-label="Віджети">
        <Counter />
        <Toggle />
      </Grid>

      <PokemonFilters />
      <FavoritesPanel />

      {renderStatus()}
      {hasData && (
        <Stack gap={6} busy={isUpdating}>
          <PokemonCharts pokemons={pokemons} />
          <PokemonTable pokemons={pokemons} />
          <FilteredList pokemons={pokemons} types={getUniqueTypes(pokemons)} />
        </Stack>
      )}
    </Stack>
  )
}

export default DashboardPage
