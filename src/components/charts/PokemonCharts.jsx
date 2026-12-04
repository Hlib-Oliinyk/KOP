import { CHART_PALETTE, Grid } from '../../design-system'
import ChartWidget from './ChartWidget'
import { CHART_IDS } from '../../constants/charts'
import { getTypeColor } from '../../theme/pokemonTypeColors'
import { getStatsChartData, getTypeDistribution } from '../../utils/pokemonStats'

const TYPE_SERIES = [{ key: 'count', label: 'Покемонів' }]

const STATS_SERIES = [
  { key: 'hp', label: 'HP', color: CHART_PALETTE[2] },
  { key: 'attack', label: 'Атака', color: CHART_PALETTE[1] },
]

function PokemonCharts({ pokemons }) {
  const typeData = getTypeDistribution(pokemons).map((row) => ({ ...row, color: getTypeColor(row.type) }))

  return (
    <Grid minItemWidth="lg" gap={3}>
      <ChartWidget
        chartId={CHART_IDS.types}
        title="Розподіл за типами"
        description="Покемон із двома типами враховується в кожному з них"
        types={['bar', 'line', 'pie']}
        data={typeData}
        xKey="type"
        series={TYPE_SERIES}
      />
      <ChartWidget
        chartId={CHART_IDS.stats}
        title="HP та атака"
        description="Базові характеристики покемонів за поточними фільтрами"
        types={['bar', 'line', 'area']}
        data={getStatsChartData(pokemons)}
        xKey="name"
        series={STATS_SERIES}
      />
    </Grid>
  )
}

export default PokemonCharts
