import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'

const links = ['Home', 'Timetable', 'Classes', 'Inbox', 'FAQ', 'Support']
const socials = ['facebook', 'instagram', 'tiktok', 'youtube']

export default function Footer() {
  return (
    <footer className="bg-white mx-auto px-4 py-8 sm:px-6 lg:px-18 flex flex-col lg:items-center justify-between h-full w-full overflow-x-hidden">
      <Logo className="w-[175px] mb-10" />
      <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8 mb-10 lg:mb-15">
        {links.map((l) => (
          <Link key={l} to="#" className="text-[20px] font-semibold">{l}</Link>
        ))}
      </div>
      <div className="grid grid-cols-12 gap-10 lg:gap-3 w-full">
        <div className="col-span-12 lg:col-span-4 flex items-center justify-center min-w-0">
          <div className="flex flex-col gap-2 w-full max-w-md min-w-0">
            <span className="text-[16px]">Newsletter</span>
            <div className="relative flex items-center mx-auto w-full">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 min-w-0 px-5 py-3 pr-36 rounded-full border border-gray-300 focus:outline-none w-full"
              />
              <button type="button" className="absolute right-0 px-6 py-3 bg-black rounded-full hover:bg-gray-800 transition">
                <span className="text-white text-[16px] font-semibold">Subscribe</span>
              </button>
            </div>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-4 flex items-end justify-center">
          <div className="flex items-center justify-between gap-5">
            {socials.map((s) => (
              <a key={s} href="#" aria-label={s} className="transition hover:opacity-70">
                <img src={`/assets/icons/social-media/${s}.svg`} alt="" className="size-10" />
              </a>
            ))}
          </div>
        </div>
        <div className="col-span-12 lg:col-span-4 flex items-end justify-center">
          <span className="text-[16px] font-poppins font-medium">© 2025 NovaLearn+. All rights reserved</span>
        </div>
      </div>
    </footer>
  )
}
