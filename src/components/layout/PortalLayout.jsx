import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

// Shared shell for the student / tutor / parent portals and the public auth pages.
export default function PortalLayout({ profileLabel, homeTo, footer = false, children }) {
  return (
    <div className="min-h-full bg-primary font-inter">
      <Navbar profileLabel={profileLabel} homeTo={homeTo} />
      <section className="w-full bg-primary text-white px-4 py-10">
        <div className="w-full max-w-screen-xl mx-auto">{children}</div>
      </section>
      {footer && <Footer />}
    </div>
  )
}
