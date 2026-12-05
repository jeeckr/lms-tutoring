// Bordered table with the admin header row. Rows are passed as children (<Tr>...).
export default function TableShell({ headers, children }) {
  return (
    <div className="overflow-x-auto border border-[#424242] rounded-[12px] mb-10">
      <table className="min-w-full border border-[#424242] rounded-[12px] overflow-hidden text-sm text-left">
        <thead className="bg-gray-800 text-gray-200">
          <tr>
            {headers.map((header, i) => (
              <th key={`${header}-${i}`} className="p-4 border border-[#424242]">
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
