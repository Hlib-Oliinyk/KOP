import { useState } from 'react'
import { FormField, Grid, Panel, Select } from '../../design-system'
import PokemonListItems from './PokemonListItems'

const ALL_TYPES = 'Усі'

function FilteredList({ pokemons, types }) {
  const [selectedType, setSelectedType] = useState(ALL_TYPES)

  const activeType = types.includes(selectedType) ? selectedType : ALL_TYPES
  const typeOptions = [ALL_TYPES, ...types].map((type) => ({ value: type, label: type }))

  const filteredPokemons =
    activeType === ALL_TYPES
      ? pokemons
      : pokemons.filter((pokemon) => pokemon.types.includes(activeType))

  return (
    <Panel title="Покемони за типом">
      <Grid minItemWidth="sm" stretch={false}>
        <FormField label="Тип">
          <Select options={typeOptions} value={activeType} onChange={(event) => setSelectedType(event.target.value)} />
        </FormField>
      </Grid>
      <PokemonListItems pokemons={filteredPokemons} />
    </Panel>
  )
}

export default FilteredList
