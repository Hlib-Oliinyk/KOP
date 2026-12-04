import { Divider, MetricBar, Panel, Stack } from '../../design-system'

const STAT_LABELS = {
  hp: 'HP',
  attack: 'Атака',
  defense: 'Захист',
  'special-attack': 'Спец. атака',
  'special-defense': 'Спец. захист',
  speed: 'Швидкість',
}

const MAX_STAT_VALUE = 255

function PokemonStats({ stats }) {
  const total = stats.reduce((sum, stat) => sum + stat.value, 0)

  return (
    <Panel title="Характеристики">
      <Stack gap={2}>
        {stats.map((stat) => (
          <MetricBar key={stat.key} label={STAT_LABELS[stat.key] ?? stat.key} value={stat.value} max={MAX_STAT_VALUE} />
        ))}
        <Divider />
        <MetricBar label="Разом" value={total} />
      </Stack>
    </Panel>
  )
}

export default PokemonStats
