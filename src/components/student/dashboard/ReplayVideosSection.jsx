import { useState } from 'react'
import SectionTitle from '../SectionTitle.jsx'
import ReplayTile from '../ReplayTile.jsx'
import ReplayVideoModal from '../ReplayVideoModal.jsx'
import { dashboardReplays } from '@/data/student.js'

export default function ReplayVideosSection() {
  const [open, setOpen] = useState(false)

  return (
    <section className="col-span-12 md:col-span-12 lg:col-span-4">
      <SectionTitle icon="/assets/icons/replay.svg">Replay Videos</SectionTitle>
      <div className="h-[70vh] lg:h-[135vh] overflow-y-auto">
        <div className="space-y-6 pr-4">
          {dashboardReplays.map((video) => (
            <ReplayTile
              key={video.id}
              label={video.soon ? 'Replay Available Soon' : undefined}
              onClick={() => setOpen(true)}
            />
          ))}
        </div>
      </div>
      <ReplayVideoModal open={open} onClose={() => setOpen(false)} />
    </section>
  )
}
