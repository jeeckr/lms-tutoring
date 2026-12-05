import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PortalLayout from '@/components/layout/PortalLayout.jsx'
import PageHeader from '@/components/layout/PageHeader.jsx'
import ChildrenList from '@/components/parent/ChildrenList.jsx'
import ProgressPanel from '@/components/parent/ProgressPanel.jsx'
import NoProgress from '@/components/parent/NoProgress.jsx'
import { children } from '@/data/parent.js'

export default function ParentHomePage() {
  const [params] = useSearchParams()
  const [selectedId, setSelectedId] = useState(params.get('child'))
  const selected = children.find((c) => c.id === selectedId)

  return (
    <PortalLayout profileLabel="Parent Profile" homeTo="/parent/home" footer>
      <PageHeader eyebrow="Parent Dashboard" title="My Profile" image="/assets/images/parent-profile-vector.svg" />
      <div className="mt-10 pb-16 w-full grid grid-cols-1 lg:grid-cols-4 gap-5 lg:divide-x lg:divide-zinc-700">
        <ChildrenList items={children} selectedId={selected?.id} onSelect={setSelectedId} />
        {selected ? <ProgressPanel child={selected} /> : <NoProgress />}
      </div>
    </PortalLayout>
  )
}
