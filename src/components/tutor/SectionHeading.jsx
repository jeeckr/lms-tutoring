// Icon + title used for dashboard sections ("My Subject", "My Class", ...).
export default function SectionHeading({ icon, title, hint, className = 'mb-6' }) {
  return (
    <div className={className}>
      <div className={`flex items-center gap-3 ${hint ? 'mb-2' : ''}`}>
        <img src={icon} alt="" className="size-6" />
        <h6 className="text-[20px] text-gray-75 font-semibold">{title}</h6>
      </div>
      {hint && <span className="text-gray-910 text-[15px]">{hint}</span>}
    </div>
  )
}
