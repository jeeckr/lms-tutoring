// Small heading with the shield-person icon, used above each parent dashboard block.
export default function SectionHeading({ children, iconClass = 'w-4' }) {
  return (
    <h2 className="flex items-center space-x-3 text-lg">
      <img src="/assets/icons/user-profile.svg" alt="" className={iconClass} />
      <span>{children}</span>
    </h2>
  )
}
