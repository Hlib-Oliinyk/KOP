import { useState } from 'react'

export function useSortState(initialSort) {
  const [sort, setSort] = useState(initialSort)

  const toggleSort = (key) => {
    setSort((current) =>
      current.key === key
        ? { key, direction: current.direction === 'asc' ? 'desc' : 'asc' }
        : { key, direction: 'asc' },
    )
  }

  return [sort, toggleSort]
}
