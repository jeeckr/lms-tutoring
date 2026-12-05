import { Link } from 'react-router-dom'
import { Truncate } from './DataTable.jsx'

// "View" pill used in the last column of the data tables.
export function ViewLink({ to }) {
  return (
    <Link
      to={to}
      className="block bg-gray-50 hover:bg-gray-200 rounded-full text-center text-sm px-8 py-3 cursor-pointer w-full min-w-24 text-black text-[16px] font-semibold"
    >
      View
    </Link>
  )
}

// Value + round pencil button (edit the value on another screen).
export function EditableValue({ value, to = '#', label }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <Truncate className="max-w-[10rem]">{value}</Truncate>
      <Link
        to={to}
        aria-label={label}
        className="bg-white hover:bg-gray-200 rounded-full size-8 shrink-0 flex items-center justify-center cursor-pointer"
      >
        <img src="/assets/icons/pencil.svg" alt="" className="size-4" />
      </Link>
    </div>
  )
}
