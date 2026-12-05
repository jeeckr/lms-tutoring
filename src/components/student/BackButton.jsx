import { Link } from 'react-router-dom'

// Round white back arrow shown next to a page title.
export default function BackButton({ to }) {
  return (
    <Link to={to} className="bg-white rounded-full w-8 h-8 flex items-center justify-center cursor-pointer">
      <img src="/assets/icons/arrow-left.svg" alt="Back" className="size-4" />
    </Link>
  )
}
