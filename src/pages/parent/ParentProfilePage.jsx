import PortalLayout from '@/components/layout/PortalLayout.jsx'
import PageHeader from '@/components/layout/PageHeader.jsx'
import BasicProfileForm from '@/components/parent/BasicProfileForm.jsx'
import LinkedChildren from '@/components/parent/LinkedChildren.jsx'
import PreferenceToggles from '@/components/parent/PreferenceToggles.jsx'
import SectionHeading from '@/components/parent/SectionHeading.jsx'
import { children } from '@/data/parent.js'

export default function ParentProfilePage() {
  return (
    <PortalLayout profileLabel="Parent Profile" homeTo="/parent/home" footer>
      <PageHeader eyebrow="Parent" title="My Profile" image="/assets/images/parent-profile-vector.svg" />
      <div className="space-y-10 divide-y divide-zinc-700 pb-16">
        <BasicProfileForm />
        <LinkedChildren items={children} />
        <div className="w-full pt-10 pb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
            <SectionHeading iconClass="w-6">My Preferences</SectionHeading>
          </div>
          <PreferenceToggles />
        </div>
      </div>
    </PortalLayout>
  )
}
