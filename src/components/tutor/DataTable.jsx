// Dark bordered table shell. Pass column labels as `columns` and Row elements as children.
export default function DataTable({ columns, children, className = '' }) {
  return (
    <div className={`overflow-x-auto border border-[#424242] rounded-[12px] mb-10 ${className}`}>
      <table className="min-w-full border border-[#424242] rounded-[12px] overflow-hidden text-sm text-left">
        <thead className="bg-gray-800 text-gray-200">
          <tr>
            {columns.map((column) => (
              <th key={column} className="p-4 border border-[#424242]">{column}</th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-gray-900 divide-y divide-gray-800 text-gray-50">{children}</tbody>
      </table>
    </div>
  )
}

export function Row({ children, className = 'odd:bg-[#141414] even:bg-[#171717]' }) {
  return <tr className={className}>{children}</tr>
}

export function Cell({ children, className = '', ...rest }) {
  return <td className={`p-4 border border-gray-700 ${className}`} {...rest}>{children}</td>
}
