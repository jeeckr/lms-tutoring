import { Link } from 'react-router-dom'

const buttonClass =
  'bg-white hover:bg-gray-200 rounded-full size-8 shrink-0 flex items-center justify-center cursor-pointer'

// Round back arrow + section title shown at the top of every sub screen.
// Pass `to` for a route link or `onClick` to step back inside a multi step screen.
export default function BackHeading({ to, onClick, title }) {
  const arrow = <img src="/assets/icons/arrow-left.svg" alt="" className="size-4" />
  return (
    <div className="flex items-center gap-5 lg:gap-10 mb-10">
      {onClick ? (
        <button type="button" onClick={onClick} aria-label="Go back" className={buttonClass}>{arrow}</button>
      ) : (
        <Link to={to} aria-label="Go back" className={buttonClass}>{arrow}</Link>
      )}
      <h6 className="text-[20px] text-gray-75 font-semibold">{title}</h6>
    </div>
  )
}
