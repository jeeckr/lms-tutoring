import { Link } from 'react-router-dom'

const variants = {
  light: 'bg-gray-50 hover:bg-gray-200 text-black',
  dark: 'bg-black hover:bg-gray-800 text-white',
  outline: 'border border-white/30 hover:bg-white/10 text-white',
}

// Pill button. Pass `to` to render a router link.
export default function Button({ variant = 'light', to, className = '', children, ...rest }) {
  const cls = `inline-flex items-center justify-center rounded-full text-sm px-5 py-3 cursor-pointer text-[16px] font-semibold ${variants[variant]} ${className}`
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>
  return <button type="button" className={cls} {...rest}>{children}</button>
}
