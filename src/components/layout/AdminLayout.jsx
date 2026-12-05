import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Logo from './Logo.jsx'
import Icon from '@/components/ui/Icon.jsx'
import { adminMenu } from './adminMenu.js'

function MenuItems({ onNavigate, mobile }) {
  const { pathname } = useLocation()
  const row = `flex items-center gap-3 px-4 border-l-4 border-transparent ${mobile ? 'py-3' : 'py-4'} hover:bg-[#1E1E1F] transition-colors`
  return (
    <ul className={mobile ? 'divide-y divide-white/10 px-1' : ''}>
      {adminMenu.map((item) => (
        <li key={item.key}>
          {item.children ? (
            <details className="group" open={item.children.some((c) => pathname.startsWith(c.to)) || undefined}>
              <summary
                className={`${row} cursor-pointer list-none [&::-webkit-details-marker]:hidden ${
                  item.children.some((c) => pathname.startsWith(c.to)) ? 'border-white/60' : ''
                }`}
              >
                <Icon icon={item.icon} className="text-white shrink-0" />
                <span className="text-sm flex-1 min-w-0">{item.label}</span>
                <Icon icon="majesticons:chevron-down" width={18} className="transition group-open:rotate-180" />
              </summary>
              <div className="bg-white/[0.03]">
                {item.children.map((c) => (
                  <NavLink
                    key={c.key}
                    to={c.to}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      `block px-12 py-2.5 text-sm hover:bg-[#1E1E1F] transition-colors ${isActive ? 'bg-[#1E1E1F] font-semibold text-white' : 'text-gray-200'}`
                    }
                  >
                    {c.label}
                  </NavLink>
                ))}
              </div>
            </details>
          ) : (
            <NavLink
              to={item.to}
              onClick={onNavigate}
              className={({ isActive }) => `${row} ${isActive ? 'bg-[#1E1E1F] border-white font-semibold' : ''}`}
            >
              <Icon icon={item.icon} className="text-white shrink-0" />
              <span className="text-sm">{item.label}</span>
            </NavLink>
          )}
        </li>
      ))}
    </ul>
  )
}

// Shell for every admin page: fixed navbar, collapsible mobile sidebar, desktop sidebar,
// dark header (eyebrow + title) and a content area. `pageTitle` is the small heading above the content.
export default function AdminLayout({ eyebrow = 'Admin Dashboard', title = 'Welcome Back!', pageTitle, children }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <div className="font-inter">
      <Navbar fixed profileLabel="Admin Profile" homeTo="/admin/dashboard" onMenuClick={() => setOpen(true)} />

      {open && <div className="fixed inset-0 top-20 md:top-24 z-50 bg-black/40 lg:hidden" onClick={close} />}
      <aside
        className={`fixed left-0 top-20 md:top-24 bottom-0 z-[60] w-72 max-w-[85%] bg-primary text-white transform transition-transform duration-300 lg:hidden ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-full flex flex-col">
          <div className="flex items-center justify-between px-4 h-16 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Logo className="h-10" tone="light" />
              <span className="text-sm font-semibold">Menu</span>
            </div>
            <button type="button" onClick={close} className="inline-flex w-9 h-9 items-center justify-center rounded-full cursor-pointer hover:bg-white/10" aria-label="Close sidebar">
              <Icon icon="majesticons:close" />
            </button>
          </div>
          <nav className="overflow-y-auto py-2 h-[calc(100%-4rem)]">
            <MenuItems mobile onNavigate={close} />
          </nav>
        </div>
      </aside>

      <section className="w-full min-h-[100vh] bg-primary text-white pt-20 md:pt-24">
        <div className="flex flex-col lg:flex-row justify-between gap-5 lg:items-end border-b-2 border-white/10 py-6 px-5 sm:px-10 lg:px-20">
          <div className="flex flex-col">
            <span className="text-gray-250">{eyebrow}</span>
            <h1 className="text-4xl font-bold tracking-tight text-white">{title}</h1>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr]">
          <div className="w-full bg-gray-1000 hidden lg:block">
            <nav className="sticky top-24 overflow-hidden">
              <MenuItems />
            </nav>
          </div>
          <div className="min-w-0 space-y-6 pt-8 pb-20 px-5 sm:px-10">
            {pageTitle && <h1 className="text-gray-100 font-[600]">{pageTitle}</h1>}
            {children}
          </div>
        </div>
      </section>
    </div>
  )
}
