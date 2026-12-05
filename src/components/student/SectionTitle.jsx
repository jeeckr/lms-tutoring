// Icon + heading used above every block of content.
export default function SectionTitle({ icon, children, className = 'mb-6' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {icon && <img src={icon} alt="" className="size-6" />}
      <h6 className="text-[20px] text-gray-75 font-semibold">{children}</h6>
    </div>
  )
}
