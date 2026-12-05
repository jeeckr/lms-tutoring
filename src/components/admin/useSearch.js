import { useMemo, useState } from 'react'

// Client-side search: keeps the rows whose values contain the query (case-insensitive).
export default function useSearch(rows) {
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return rows
    return rows.filter((row) => JSON.stringify(Object.values(row)).toLowerCase().includes(q))
  }, [rows, query])
  return { query, setQuery, filtered }
}
