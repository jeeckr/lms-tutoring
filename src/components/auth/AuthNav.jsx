import { Link } from 'react-router-dom'
import Logo from '@/components/layout/Logo.jsx'

export default function AuthNav({ links }) {
  return (
    <nav className="w-full fixed top-0 left-0 z-50 font-inter p-4">
      <div className="w-full max-w-screen-xl mx-auto flex items-center justify-between">
        <Link to="/home">
          <Logo tone="light" />
        </Link>
        <ul className="flex items-center space-x-3">
          {links.map((link) => (
            <li key={link.label}>
              <Link to={link.to} className="text-xs uppercase">{link.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
