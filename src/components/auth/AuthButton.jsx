import { Link } from 'react-router-dom'

const base =
  'w-full flex justify-center items-center text-sm md:text-base transition-all duration-300 bg-zinc-200 hover:bg-zinc-300 rounded-lg p-3'

// Full-width grey button. Pass `to` for a router link, otherwise a submit button.
export default function AuthButton({ to, children, type = 'submit', ...rest }) {
  if (to) return <Link to={to} className={base} {...rest}>{children}</Link>
  return <button type={type} className={`${base} cursor-pointer`} {...rest}>{children}</button>
}
