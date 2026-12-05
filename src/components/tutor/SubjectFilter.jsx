import { subjectInfo } from '@/data/tutor.js'

// Subject cover + name with the filter controls beside it. Used by the list screens.
export default function SubjectFilter({ children, className = 'col-span-3 lg:col-span-1' }) {
  return (
    <div className={className}>
      <div className="flex flex-col lg:flex-row items-center gap-8">
        <div className="w-full lg:w-[150px]">
          <img
            src={subjectInfo.image}
            alt={`${subjectInfo.name} cover`}
            className="w-full h-auto lg:h-[130px] rounded-[13px] object-cover"
          />
        </div>
        <div className="flex flex-col justify-between w-full h-full">
          <span className="font-bebas pb-3">{subjectInfo.name}</span>
          {children}
        </div>
      </div>
    </div>
  )
}
