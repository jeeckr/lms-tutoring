// Bordered table with the admin header row. Rows are passed as children (<Tr>...).
// `headers` can be strings or elements (sortable headers).
export default function TableShell({ headers, children }) {
  return (
    <div className="overflow-x-auto border border-[#424242] rounded-[12px] mb-10">
      <table className="min-w-full border-collapse text-sm text-left">
        <thead className="bg-gray-800 text-gray-200">
          <tr>
            {headers.map((header, i) => (
              <th key={i} className="px-3 py-4 xl:px-4 border border-[#424242] font-semibold align-middle">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-gray-900 divide-y divide-gray-800 text-gray-50">{children}</tbody>
      </table>
    </div>
  )
}
