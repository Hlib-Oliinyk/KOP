import { Badge, List, Panel, Stack, Text } from '../../design-system'

function PokemonAbilities({ abilities }) {
  return (
    <Panel title="Здібності">
      <List
        items={abilities}
        getKey={(ability) => ability.name}
        renderItem={(ability) => (
          <Stack direction="row" gap={2} align="center">
            <Text as="span">{ability.name}</Text>
            {ability.isHidden && (
              <Badge variant="outline" size="sm">
                прихована
              </Badge>
            )}
          </Stack>
        )}
      />
    </Panel>
  )
}

export default PokemonAbilities
