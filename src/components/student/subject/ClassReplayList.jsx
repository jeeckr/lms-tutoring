import { useState } from 'react'
import ReplayTile from '../ReplayTile.jsx'
import ReplayVideoModal from '../ReplayVideoModal.jsx'
import { classDetail, classReplays, replayStatusStyles } from '@/data/student.js'

// Right column of the class detail page: replay videos with their watch status.
export default function ClassReplayList({ topic }) {
  const [active, setActive] = useState(null)
  const videos = classReplays.filter((video) => !topic || video.topic === topic)

  return (
    <section>
      <div className="flex items-center justify-between gap-3 lg:pr-3 mb-6">
        <div className="flex items-center gap-3">
          <img src="/assets/icons/replay.svg" alt="" className="size-6" />
          <h6 className="text-[20px] text-gray-75 font-semibold">Replay Videos</h6>
        </div>
        <span className="text-[15px] text-gray-400">available until: {classDetail.replayAvailableUntil}</span>
      </div>
      <div>
        <div className="space-y-8 lg:pr-4">
          {videos.map((video) => (
            <div key={video.id} className="flex flex-col gap-5">
              <ReplayTile
                height="h-[242px]"
                label={video.soon ? 'Replay Available Soon' : undefined}
                labelClass="text-[#F8C026]"
                onClick={() => setActive(video)}
              />
              <div className="flex flex-col gap-3 px-5">
                <span className="text-white text-[15px]">{video.title}</span>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-275">Watch :</span>
                    <span
                      className={`w-[150px] inline-flex items-center justify-center px-2 py-2 font-medium rounded-full ${replayStatusStyles[video.status]}`}
                    >
                      {video.status}
                    </span>
                  </div>
                  <span className="text-[15px] text-gray-400">{video.date}</span>
                </div>
              </div>
            </div>
          ))}
          {videos.length === 0 && <p className="text-gray-200">No replay videos for this topic.</p>}
        </div>
      </div>
      <ReplayVideoModal open={Boolean(active)} onClose={() => setActive(null)} subject={classDetail.subject} topic={active?.title} />
    </section>
  )
}
