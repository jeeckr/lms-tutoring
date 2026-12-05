import { Link } from 'react-router-dom'

// Round icon button used in table action columns. `icon` is a file name in /assets/icons
// (eye, pencil, trash, export...). `label` is shown under the icon; `ariaLabel` is for icon-only buttons. Renders a link when `to` is given, a button otherwise.
export default function IconAction({ icon, label, ariaLabel, to, onClick, inline = false }) {
  const layout = inline ? 'flex items-center gap-2' : 'flex flex-col items-center'
  const content = (
    <>
      <span className="bg-gray-50 hover:bg-gray-200 w-[35px] h-[35px] rounded-full p-2 flex items-center justify-center">
        <img src={`/assets/icons/${icon}.svg`} alt="" className="size-5 text-black" />
      </span>
      {label && <span className={inline ? '' : 'text-[#5F5F5F] text-[10px]'}>{label}</span>}
    </>
  )
  const props = { className: layout, 'aria-label': ariaLabel ?? label ?? icon }
  if (to) {
    return (
      <Link to={to} {...props}>
        {content}
      </Link>
    )
  }
  return (
    <button type="button" onClick={onClick} {...props}>
      {content}
    </button>
  )
}
