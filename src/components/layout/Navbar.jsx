import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import Icon from '@/components/ui/Icon.jsx'

// Top bar used by every portal (student / tutor / parent) and admin.
// `onMenuClick` shows a hamburger on small screens (admin sidebar).
export default function Navbar({ profileLabel, homeTo = '/home', fixed = false, onMenuClick }) {
  return (
    <nav
      className={`w-full h-20 md:h-24 bg-zinc-50 px-4 ${
        fixed ? 'fixed inset-x-0 top-0 z-40 border-b border-zinc-200/60' : ''
      }`}
    >
      <div className="w-full h-full max-w-screen-xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          {onMenuClick && (
            <button
              type="button"
              onClick={onMenuClick}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md hover:bg-zinc-200"
              aria-label="Open sidebar"
            >
              <Icon icon="majesticons:menu" width={22} />
            </button>
          )}
          <Link to={homeTo}>
            <Logo />
          </Link>
        </div>
        {profileLabel && (
          <div className="flex items-center space-x-3">
            <span className="text-zinc-500 font-medium text-sm">{profileLabel}</span>
            <button
              type="button"
              className="w-10 h-10 flex items-center justify-center transition-all duration-300 hover:bg-gray-800 bg-black rounded-full ring-2 ring-black ring-offset-2"
            >
              <img src="/assets/icons/user-profile.svg" alt="" className="size-5" />
            </button>
            <Icon icon="majesticons:chevron-down" width={24} />
          </div>
        )}
      </div>
    </nav>
  )
}
