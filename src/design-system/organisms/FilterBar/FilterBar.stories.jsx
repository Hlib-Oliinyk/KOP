import { useState } from 'react'
import FilterBar from './FilterBar'
import FormField from '../../molecules/FormField/FormField'
import Input from '../../atoms/Input/Input'
import Select from '../../atoms/Select/Select'

const INITIAL = { query: '', category: '' }

const categories = [
  { value: '', label: 'Усі категорії' },
  { value: 'books', label: 'Книги' },
  { value: 'music', label: 'Музика' },
]

export default {
  title: 'Organisms/FilterBar',
  component: FilterBar,
  parameters: {
    docs: {
      description: { component: 'Панель фільтрів зі скиданням.' },
    },
  },
  argTypes: { children: { control: false } },
  args: { title: 'Пошук і фільтри' },
  render: function FilterBarStory(args) {
    const [filters, setFilters] = useState(INITIAL)
    const update = (key) => (event) => setFilters({ ...filters, [key]: event.target.value })

    return (
      <FilterBar {...args} onReset={() => setFilters(INITIAL)} canReset={filters !== INITIAL}>
        <FormField label="Назва">
          <Input type="search" value={filters.query} onChange={update('query')} placeholder="Пошук" />
        </FormField>
        <FormField label="Категорія">
          <Select options={categories} value={filters.category} onChange={update('category')} />
        </FormField>
      </FilterBar>
    )
  },
}

export const Default = {}
