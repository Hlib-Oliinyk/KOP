import { Link, useNavigate } from 'react-router'
import { useSelector } from 'react-redux'
import { DataTable, Panel, TextLink, useSortState } from '../../design-system'
import TypeBadges from '../pokemon/TypeBadges'
import FavoriteButton from '../favorites/FavoriteButton'
import { selectIsNormal } from '../../store/settingsSlice'
import { sortPokemons } from '../../utils/sortPokemons'
import { formatHeight, formatWeight } from '../../utils/units'
import { getPokemonPath } from '../../routes/paths'

const INITIAL_SORT = { key: 'id', direction: 'asc' }

function getColumns(isNormal) {
  return [
    {
      key: 'favorite',
      header: 'Обране',
      hideHeader: true,
      compact: true,
      width: 'var(--size-control-lg)',
      render: (pokemon) => <FavoriteButton pokemon={pokemon} />,
    },
    { key: 'id', header: '№', sortable: true, width: '7%' },
    {
      key: 'name',
      header: "Ім'я",
      sortable: true,
      width: '21%',
      render: (pokemon) => (
        <TextLink as={Link} to={getPokemonPath(pokemon.id)}>
          {pokemon.name}
        </TextLink>
      ),
    },
    { key: 'types', header: 'Типи', width: '24%', render: (pokemon) => <TypeBadges types={pokemon.types} /> },
    { key: 'hp', header: 'HP', sortable: true, width: '10%', render: (pokemon) => pokemon.stats.hp },
    { key: 'attack', header: 'Атака', sortable: true, width: '10%', render: (pokemon) => pokemon.stats.attack },
    {
      key: 'height',
      header: 'Зріст',
      sortable: true,
      width: '14%',
      render: (pokemon) => formatHeight(pokemon.height, isNormal),
    },
    {
      key: 'weight',
      header: 'Вага',
      sortable: true,
      width: '14%',
      render: (pokemon) => formatWeight(pokemon.weight, isNormal),
    },
  ]
}

function PokemonTable({ pokemons }) {
  const isNormal = useSelector(selectIsNormal)
  const navigate = useNavigate()
  const [sort, toggleSort] = useSortState(INITIAL_SORT)

  return (
    <Panel title="Таблиця покемонів">
      <DataTable
        caption="Таблиця покемонів"
        columns={getColumns(isNormal)}
        rows={sortPokemons(pokemons, sort.key, sort.direction)}
        getRowKey={(pokemon) => pokemon.id}
        sort={sort}
        onSortChange={toggleSort}
        onRowClick={(pokemon) => navigate(getPokemonPath(pokemon.id))}
      />
    </Panel>
  )
}

export default PokemonTable
