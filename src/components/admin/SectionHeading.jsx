// Small heading above a table or card block, with optional muted sub line and right-hand slot.
export default function SectionHeading({ title, subtitle, aside, titleClassName = 'font-[600]' }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div>
        <h6 className={titleClassName}>{title}</h6>
        {subtitle && <p className="text-[#8a8a8a]">{subtitle}</p>}
      </div>
      {aside}
    </div>
  )
}
