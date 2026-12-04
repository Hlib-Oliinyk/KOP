import { fn } from 'storybook/test'
import DataTable from './DataTable'
import { useSortState } from './useSortState'
import Badge from '../../atoms/Badge/Badge'
import TextLink from '../../atoms/TextLink/TextLink'

const users = [
  { id: 1, name: 'Олена Коваль', role: 'Адміністратор', projects: 12, active: true },
  { id: 2, name: 'Андрій Мельник', role: 'Розробник', projects: 7, active: true },
  { id: 3, name: 'Ірина Шевчук', role: 'Дизайнер', projects: 4, active: false },
  { id: 4, name: 'Богдан Бондар', role: 'Аналітик', projects: 9, active: true },
]

const columns = [
  { key: 'id', header: '№', sortable: true, width: '10%' },
  {
    key: 'name',
    header: "Ім'я",
    sortable: true,
    width: '35%',
    render: (user) => <TextLink href="#">{user.name}</TextLink>,
  },
  { key: 'role', header: 'Роль', width: '25%' },
  { key: 'projects', header: 'Проєкти', sortable: true, width: '15%' },
  {
    key: 'active',
    header: 'Статус',
    width: '15%',
    render: (user) => (
      <Badge tone={user.active ? 'success' : 'neutral'}>{user.active ? 'активний' : 'неактивний'}</Badge>
    ),
  },
]

function sortRows(rows, { key, direction }) {
  const factor = direction === 'asc' ? 1 : -1
  return [...rows].sort((a, b) => (a[key] > b[key] ? factor : a[key] < b[key] ? -factor : 0))
}

export default {
  title: 'Organisms/DataTable',
  component: DataTable,
  parameters: {
    docs: {
      description: { component: 'Таблиця з сортуванням і кліком по рядку.' },
    },
  },
  argTypes: { columns: { control: false }, rows: { control: false } },
  args: {
    columns,
    rows: users,
    getRowKey: (user) => user.id,
    caption: 'Користувачі',
    onRowClick: fn(),
  },
}

export const Static = {
  args: { columns: columns.map((column) => ({ ...column, sortable: false })), onRowClick: undefined },
}

export const Sortable = {
  render: function SortableStory(args) {
    const [sort, toggleSort] = useSortState({ key: 'id', direction: 'asc' })
    return <DataTable {...args} rows={sortRows(args.rows, sort)} sort={sort} onSortChange={toggleSort} />
  },
}

export const Empty = { args: { rows: [], emptyMessage: 'Користувачів ще немає' } }
