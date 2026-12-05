import { useMemo, useState } from 'react'
import TableShell from './TableShell.jsx'
import { Td, Tr } from './TableCells.jsx'

const compare = (a, b) => String(a ?? '').localeCompare(String(b ?? ''), undefined, { numeric: true })

// Generic table. columns: [{ header, key?, render?(row, index) }]. Columns with a `key` can be sorted
// by clicking their header (click again to reverse).
export default function DataTable({ columns, rows, rowKey = 'id' }) {
  const [sort, setSort] = useState(null)

  const sorted = useMemo(() => {
    if (!sort) return rows
    const list = [...rows].sort((a, b) => compare(a[sort.key], b[sort.key]))
    return sort.desc ? list.reverse() : list
  }, [rows, sort])

  const toggleSort = (key) =>
    setSort((prev) => (prev?.key === key ? (prev.desc ? null : { key, desc: true }) : { key, desc: false }))

  const headers = columns.map((col) => {
    if (!col.key) return col.header
    const active = sort?.key === col.key
    return (
      <button
        type="button"
        onClick={() => toggleSort(col.key)}
        aria-label={`Sort by ${col.header}`}
        className="inline-flex items-center gap-1.5 text-left font-[inherit] cursor-pointer hover:text-white transition-colors"
      >
        {col.header}
        <span className={`text-[10px] leading-none ${active ? 'text-white' : 'text-white/25'}`} aria-hidden="true">
          {active ? (sort.desc ? '▼' : '▲') : '⇅'}
        </span>
      </button>
    )
  })

  return (
    <TableShell headers={headers}>
      {sorted.length === 0 && (
        <Tr>
          <Td colSpan={columns.length} className="text-center text-gray-200">
            No results found
          </Td>
        </Tr>
      )}
      {sorted.map((row, index) => (
        <Tr key={row[rowKey]}>
          {columns.map((col, colIndex) => (
            <Td key={`${col.header}-${colIndex}`}>{col.render ? col.render(row, index) : row[col.key]}</Td>
          ))}
        </Tr>
      ))}
    </TableShell>
  )
}
