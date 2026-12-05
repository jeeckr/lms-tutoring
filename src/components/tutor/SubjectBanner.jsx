import { subjectInfo } from '@/data/tutor.js'

// Subject cover + name shown at the top-left of the form screens.
export default function SubjectBanner() {
  return (
    <div className="flex flex-col gap-3 items-center">
      <div className="flex items-center justify-center">
        <img
          src={subjectInfo.image}
          alt={`${subjectInfo.name} cover`}
          className="w-[154px] h-[186px] rounded-[13px] object-cover"
        />
      </div>
      <span className="font-bebas">{subjectInfo.name}</span>
    </div>
  )
}
