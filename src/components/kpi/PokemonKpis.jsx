import { Grid, StatCard } from '../../design-system'
import { getMostCommonType, getAverageHp, getUniqueTypes } from '../../utils/pokemonStats'

function PokemonKpis({ pokemons }) {
  const totalPokemons = pokemons.length
  const totalTypes = getUniqueTypes(pokemons).length
  const { type: topType, count: topTypeCount } = getMostCommonType(pokemons)
  const avgHp = getAverageHp(pokemons)

  return (
    <Grid as="section" minItemWidth="sm" gap={3} aria-label="Ключові показники">
      <StatCard label="Усього покемонів" value={totalPokemons} caption="за поточними фільтрами" />
      <StatCard label="Кількість типів" value={totalTypes} caption="серед вибірки" />
      <StatCard label={`Тип: ${topType}`} value={topTypeCount} caption="покемонів цього типу" trend="up" />
      <StatCard label="Середній HP" value={avgHp} caption={`серед ${totalPokemons} покемонів`} />
    </Grid>
  )
}

export default PokemonKpis
