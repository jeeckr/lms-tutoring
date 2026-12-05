export function Tr({ children }) {
  return <tr className="odd:bg-[#141414] even:bg-[#171717]">{children}</tr>
}

export function Td({ className = '', children, ...rest }) {
  return (
    <td className={`p-4 border border-gray-700 ${className}`} {...rest}>
      {children}
    </td>
  )
}
