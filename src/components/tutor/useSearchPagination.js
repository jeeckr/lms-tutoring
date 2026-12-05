import { useMemo, useState } from 'react'

// Client side search and paging for the dummy tables.
export default function useSearchPagination(rows, pageSize = 10) {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return rows
    return rows.filter((row) => Object.values(row).join(' ').toLowerCase().includes(query))
  }, [rows, search])

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const currentPage = Math.min(page, pageCount)
  const visible = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  return {
    search,
    onSearch: (value) => {
      setSearch(value)
      setPage(1)
    },
    page: currentPage,
    pageCount,
    onPage: setPage,
    total: filtered.length,
    visible,
  }
}
