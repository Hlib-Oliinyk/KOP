import { Link } from 'react-router'
import { Avatar, Card, Icon, List, Panel, Stack, Text } from '../../design-system'
import { getPokemonPath } from '../../routes/paths'

function EvolutionCard({ evolution }) {
  return (
    <Card
      as={Link}
      to={getPokemonPath(evolution.id)}
      padding="sm"
      interactive
      selected={evolution.isCurrent}
      aria-current={evolution.isCurrent || undefined}
    >
      <Stack gap={1} align="center">
        <Avatar src={evolution.image} size="md" />
        <Text as="span" size="sm" weight={evolution.isCurrent ? 'semibold' : 'regular'}>
          {evolution.name}
        </Text>
      </Stack>
    </Card>
  )
}

function PokemonEvolutions({ stages }) {
  if (stages.length <= 1) {
    return (
      <Panel title="Еволюції">
        <Text size="sm" tone="muted">
          Цей покемон не еволюціонує
        </Text>
      </Panel>
    )
  }

  return (
    <Panel title="Еволюції">
      <List
        as="ol"
        direction="row"
        items={stages}
        getKey={(stage, index) => index}
        renderItem={(stage, index) => (
          <Stack direction="row" gap={2} align="center" wrap>
            {index > 0 && <Icon name="arrow-right" tone="muted" size="lg" />}
            {stage.map((evolution) => (
              <EvolutionCard key={evolution.id} evolution={evolution} />
            ))}
          </Stack>
        )}
      />
    </Panel>
  )
}

export default PokemonEvolutions
