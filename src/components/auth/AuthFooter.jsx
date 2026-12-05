import { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from '@/components/layout/Logo.jsx'
import { footerLinks } from '@/data/auth.js'

const socials = ['facebook', 'instagram', 'tiktok', 'youtube']

function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.includes('@')) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <label htmlFor="subscribe" className="block text-sm text-zinc-500 pb-2">
        {subscribed ? 'Thanks for subscribing!' : 'Newsletter'}
      </label>
      <div className="relative w-full h-10 md:h-12">
        <input
          type="email"
          id="subscribe"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="w-full h-full flex rounded-full text-sm text-black border px-4"
        />
        <button type="submit" className="absolute top-0 right-0 w-28 md:w-32 h-full text-sm bg-black text-white text-center rounded-full cursor-pointer transition hover:bg-zinc-800">
          Subscribe
        </button>
      </div>
    </form>
  )
}

export default function AuthFooter() {
  return (
    <footer className="w-full bg-white">
      <div className="w-full max-w-screen-xl mx-auto px-4 py-10">
        <div className="w-full flex flex-col justify-center items-center space-y-5">
          <Logo className="h-20" />
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-black py-3">
            {footerLinks.map((label) => (
              <li key={label}>
                <Link to="#" className="hover:text-zinc-500">{label}</Link>
              </li>
            ))}
          </ul>
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-10 md:gap-y-0 items-end">
            <NewsletterForm />
            <div className="w-full flex md:justify-end md:items-end space-x-3">
              {socials.map((name) => (
                <a
                  key={name}
                  href="#"
                  aria-label={name}
                  className="w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300 hover:bg-black/10"
                >
                  <img src={`/assets/icons/social-media/${name}.svg`} alt="" className="w-9 h-9" />
                </a>
              ))}
            </div>
            <div className="w-full flex md:justify-end text-black md:col-span-2 lg:col-span-1 md:pt-10 lg:pt-0">
              <p className="text-sm text-end">© 2025 NovaLearn+. All rights reserved</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
