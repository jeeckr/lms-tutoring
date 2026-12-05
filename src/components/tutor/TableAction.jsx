import { Link } from 'react-router-dom'

// "View" pill used in the last column of the data tables.
export function ViewLink({ to }) {
  return (
    <Link
      to={to}
      className="block bg-gray-50 hover:bg-gray-200 rounded-full text-center text-sm px-8 py-3 cursor-pointer w-full text-black text-[16px] font-semibold"
    >
      View
    </Link>
  )
}

// Value + round pencil button (edit the value on another screen).
export function EditableValue({ value, to = '#', label }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span>{value}</span>
      <Link
        to={to}
        aria-label={label}
        className="bg-white rounded-full w-8 h-8 flex items-center justify-center cursor-pointer"
      >
        <img src="/assets/icons/pencil.svg" alt="" className="size-4" />
      </Link>
    </div>
  )
}
