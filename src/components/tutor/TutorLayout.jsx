import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import PortalLayout from '@/components/layout/PortalLayout.jsx'
import PageHeader from '@/components/layout/PageHeader.jsx'
import { tutorHome } from '@/data/tutor.js'

// Breadcrumb: `trail` is a list of { label, to } links, `current` is the active page label.
function Breadcrumb({ trail, current }) {
  return (
    <>
      <span className="text-gray-910 text-[15px] font-medium">
        {trail.map((item, index) => (
          <Fragment key={item.label}>
            {index > 0 && ' > '}
            <Link to={item.to}>{item.label}</Link>
          </Fragment>
        ))}
      </span>
      {current && <span className="text-white text-[15px] font-medium">&gt; {current}</span>}
    </>
  )
}

// Shared shell of every tutor screen: navbar, "Welcome Back!" header, breadcrumb and footer.
export default function TutorLayout({ current, trail = [{ label: 'Home', to: tutorHome }], children }) {
  return (
    <PortalLayout profileLabel="Tutor Profile" homeTo={tutorHome} footer>
      <PageHeader
        eyebrow="Tutor Dashboard"
        title="Welcome Back!"
        image="/assets/images/tutor-profile-vector.svg"
        breadcrumb={current ? <Breadcrumb trail={trail} current={current} /> : null}
      />
      {children}
    </PortalLayout>
  )
}
