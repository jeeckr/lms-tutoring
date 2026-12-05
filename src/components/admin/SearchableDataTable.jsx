import DataTable from './DataTable.jsx'
import ListSection from './ListSection.jsx'
import useSearch from './useSearch.js'

export default function SearchableDataTable({ columns, rows }) {
  const { query, setQuery, filtered } = useSearch(rows)
  return (
    <ListSection query={query} onQueryChange={setQuery}>
      <DataTable columns={columns} rows={filtered} />
    </ListSection>
  )
}
