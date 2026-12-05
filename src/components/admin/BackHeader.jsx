import { Link } from 'react-router-dom'

// Round back arrow + title shown on detail and form pages.
export default function BackHeader({ to, title }) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <Link
          to={to}
          aria-label="Back"
          className="bg-white rounded-full w-8 h-8 flex items-center justify-center cursor-pointer"
        >
          <img src="/assets/icons/arrow-left.svg" alt="" className="size-4" />
        </Link>
        <h6 className="text-gray-100 font-[600]">{title}</h6>
      </div>
    </div>
  )
}
