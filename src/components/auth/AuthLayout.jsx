import AuthNav from './AuthNav.jsx'
import AuthFooter from './AuthFooter.jsx'
import { helpNavLinks } from '@/data/auth.js'

// Black page with the fixed top bar, the decorative header background, a centred card and the footer.
// `tall` is used by the forgot-password screen (full-height hero).
// `footer={false}` drops the footer and fits the content to one screen (login).
export default function AuthLayout({ tall = false, footer = true, children }) {
  const heroClass = !footer
    ? 'relative w-full min-h-screen flex items-center font-inter overflow-hidden px-4 pt-20 pb-6 md:pt-24 md:pb-8'
    : tall
    ? 'relative w-full min-h-screen flex items-center font-inter overflow-hidden px-4 py-24 md:py-32'
    : 'relative w-full md:max-h-[900px] flex items-center font-inter overflow-hidden px-4 py-48 md:py-56'

  return (
    <div className="bg-black text-white min-h-screen">
      <AuthNav links={helpNavLinks} />
      <header className={heroClass}>
        <img
          src="/assets/images/header-bg.svg"
          alt=""
          className={tall || !footer ? 'w-full h-full object-cover absolute top-0 left-0 -z-10' : 'w-full absolute top-0 right-0 -z-10'}
        />
        <div className="w-full max-w-screen-lg mx-auto flex justify-center items-center">{children}</div>
      </header>
      {footer && <AuthFooter />}
    </div>
  )
}
