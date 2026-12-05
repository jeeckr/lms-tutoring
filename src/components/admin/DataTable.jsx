import TableShell from './TableShell.jsx'
import { Td, Tr } from './TableCells.jsx'

// Generic table. columns: [{ header, key?, render?(row, index) }].
export default function DataTable({ columns, rows, rowKey = 'id' }) {
  return (
    <TableShell headers={columns.map((c) => c.header)}>
      {rows.length === 0 && (
        <Tr>
          <Td colSpan={columns.length} className="text-center text-gray-200">
            No results found
          </Td>
        </Tr>
      )}
      {rows.map((row, index) => (
        <Tr key={row[rowKey]}>
          {columns.map((col, colIndex) => (
            <Td key={`${col.header}-${colIndex}`}>{col.render ? col.render(row, index) : row[col.key]}</Td>
          ))}
        </Tr>
      ))}
    </TableShell>
  )
}
