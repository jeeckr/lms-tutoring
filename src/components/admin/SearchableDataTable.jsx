import { useMemo, useState } from 'react'
import DataTable from './DataTable.jsx'
import FilterTabs from './FilterTabs.jsx'
import ListSection from './ListSection.jsx'
import useSearch from './useSearch.js'

// Searchable table. Pass `filterKey` (a row field such as "status") to add a filter built from the values in that field.
export default function SearchableDataTable({ columns, rows, filterKey, filterLabel }) {
  const [filter, setFilter] = useState('All')
  const options = useMemo(
    () => (filterKey ? ['All', ...new Set(rows.map((row) => row[filterKey]).filter((v) => v && v !== '-'))] : []),
    [rows, filterKey],
  )
  const filteredByTab = useMemo(
    () => (filter === 'All' || !filterKey ? rows : rows.filter((row) => row[filterKey] === filter)),
    [rows, filter, filterKey],
  )
  const { query, setQuery, filtered } = useSearch(filteredByTab)

  return (
    <ListSection
      query={query}
      onQueryChange={setQuery}
      filters={
        filterKey && <FilterTabs label={filterLabel ?? `Filter by ${filterKey}`} options={options} value={filter} onChange={setFilter} />
      }
    >
      <DataTable columns={columns} rows={filtered} />
    </ListSection>
  )
}
