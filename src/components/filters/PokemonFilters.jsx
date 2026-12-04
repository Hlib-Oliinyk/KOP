import { useDispatch, useSelector } from 'react-redux'
import { FilterBar, FormField, Input, Select } from '../../design-system'
import { LIMIT_OPTIONS } from '../../constants/filters'
import {
  resetFilters,
  selectFilters,
  selectIsFiltersDirty,
  setLimit,
  setSearch,
  setType,
} from '../../store/filtersSlice'
import { useGetPokemonTypesQuery } from '../../store/pokeApi'
import { capitalize } from '../../utils/text'

const ALL_TYPES_OPTION = { value: '', label: 'Усі типи' }

const limitOptions = LIMIT_OPTIONS.map((limit) => ({ value: limit, label: `${limit} покемонів` }))

function PokemonFilters() {
  const filters = useSelector(selectFilters)
  const isDirty = useSelector(selectIsFiltersDirty)
  const dispatch = useDispatch()
  const { data: types, isError: typesError } = useGetPokemonTypesQuery()

  const typeOptions = [
    ALL_TYPES_OPTION,
    ...(types ?? []).map((type) => ({ value: type, label: capitalize(type) })),
  ]

  return (
    <FilterBar title="Пошук і фільтри" onReset={() => dispatch(resetFilters())} canReset={isDirty}>
      <FormField label="Назва">
        <Input
          type="search"
          placeholder="Напр. pika"
          value={filters.search}
          onChange={(event) => dispatch(setSearch(event.target.value))}
        />
      </FormField>
      <FormField label="Тип" error={typesError ? 'Не вдалося завантажити список типів' : undefined}>
        <Select
          options={typeOptions}
          value={filters.type}
          onChange={(event) => dispatch(setType(event.target.value))}
          disabled={!types}
          invalid={typesError}
        />
      </FormField>
      <FormField label="Кількість">
        <Select
          options={limitOptions}
          value={filters.limit}
          onChange={(event) => dispatch(setLimit(Number(event.target.value)))}
        />
      </FormField>
    </FilterBar>
  )
}

export default PokemonFilters
