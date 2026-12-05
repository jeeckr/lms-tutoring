import { Children } from 'react'

// Dark bordered table shell. Pass column labels as `columns` and Row elements as children.
export default function DataTable({ columns, children, className = '' }) {
  const isEmpty = Children.count(children) === 0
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
        <tbody className="bg-gray-900 divide-y divide-gray-800 text-gray-50">
          {isEmpty ? (
            <tr>
              <td colSpan={columns.length} className="p-10 text-center text-gray-200">No matching records found.</td>
            </tr>
          ) : (
            children
          )}
        </tbody>
      </table>
    </div>
  )
}

// Single line text that ends with an ellipsis (full text on hover).
export function Truncate({ children, className = 'max-w-[16rem]' }) {
  return (
    <span className={`block truncate ${className}`} title={typeof children === 'string' ? children : undefined}>
      {children}
    </span>
  )
}

export function Row({ children, className = 'odd:bg-[#141414] even:bg-[#171717]' }) {
  return <tr className={className}>{children}</tr>
}

export function Cell({ children, className = '', ...rest }) {
  return <td className={`p-4 border border-gray-700 ${className}`} {...rest}>{children}</td>
}
