import { useState } from 'react'
import SectionTitle from '../SectionTitle.jsx'
import ReplayTile from '../ReplayTile.jsx'
import ReplayVideoModal from '../ReplayVideoModal.jsx'
import { dashboardReplays } from '@/data/student.js'

export default function ReplayVideosSection() {
  const [active, setActive] = useState(null)

  return (
    <section className="col-span-12 lg:col-span-4">
      <SectionTitle icon="/assets/icons/replay.svg">Replay Videos</SectionTitle>
      <div>
        <div className="space-y-8 pr-4">
          {dashboardReplays.slice(0, 3).map((video) => (
            <div key={video.id} className="flex flex-col gap-3">
              <ReplayTile
                label={video.soon ? 'Replay Available Soon' : undefined}
                onClick={() => setActive(video)}
              />
              <div className="px-2">
                <span className="block text-white text-[15px] truncate">{video.subject}: {video.topic}</span>
                <span className="text-gray-200 text-[12px]">{video.tutor} · {video.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <ReplayVideoModal
        open={Boolean(active)}
        onClose={() => setActive(null)}
        subject={active?.subject}
        topic={active?.topic}
      />
    </section>
  )
}
