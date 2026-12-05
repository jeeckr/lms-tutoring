import BackHeading from './BackHeading.jsx'
import { subjectInfo } from '@/data/tutor.js'
import { formatDate } from './quizModel.js'

function Meta({ icon, label, value }) {
  return (
    <div className="flex gap-5">
      <img src={icon} alt="" className="w-4" />
      <div className="flex flex-col">
        <span className="text-gray-200">{label}</span>
        <span className="text-white">{value}</span>
      </div>
    </div>
  )
}

// Heading + quiz details card shown above the question steps.
export default function QuizSummaryHeader({ title, setup, onBack }) {
  return (
    <div className="pt-10">
      <BackHeading onClick={onBack} title={title} />
      <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10">
        <div className="col-span-12 lg:col-span-2">
          <div className="flex flex-col gap-3 items-center">
            <div className="flex items-center justify-center">
              <img
                src={subjectInfo.image}
                alt={`${subjectInfo.name} cover`}
                className="w-full lg:w-[154px] h-auto lg:h-[186px] rounded-[13px] object-cover"
              />
            </div>
            <span className="font-bebas">{subjectInfo.name}</span>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-10">
          <div className="bg-gray-990 rounded-[21px] p-8">
            <div className="flex items-start gap-5">
              <img src="/assets/icons/quiz.svg" alt="" className="w-8" />
              <div className="flex flex-col">
                <h6 className="text-gray-75 font-bold mb-1">{setup.topic || 'Untitled quiz'}</h6>
                <p className="text-gray-200 mb-8">From {setup.form || '-'} | {setup.group || '-'}</p>
              </div>
            </div>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 border-t border-[#2C2C2C] pt-5 lg:pr-5">
              <Meta icon="/assets/icons/calendar.svg" label="From:" value={`${formatDate(setup.startDate)} - ${formatDate(setup.endDate)}`} />
              <Meta icon="/assets/icons/undo.svg" label="Attempts Time:" value={setup.attempts || '-'} />
              <Meta icon="/assets/icons/clock.svg" label="Estimated Time:" value={setup.estimatedTime || '-'} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
