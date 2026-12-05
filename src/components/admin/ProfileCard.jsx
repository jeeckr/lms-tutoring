import StatusText from './StatusText.jsx'

// Dark card with a header bar ("Student Details") followed by one or more <ProfileSection>s.
export default function ProfileCard({ title, children }) {
  return (
    <div className="rounded-[21px] border border-[#2A2A2A] h-full">
      <div className="rounded-t-[21px] bg-[#2C2C2C] py-3 px-8">
        <span>{title}</span>
      </div>
      {children}
    </div>
  )
}

// Avatar on the left, label/value fields on the right, optional footer under a divider.
export function ProfileSection({ icon, label, footer, children }) {
  return (
    <div className="grid grid-cols-7 gap-5 p-5">
      {label && (
        <div className="col-span-7">
          <div className="rounded-[12px] bg-gray-925 py-3 px-8">
            <span className="text-[#6B6B6B]">{label}</span>
          </div>
        </div>
      )}
      <div className="col-span-7 lg:col-span-1 flex items-center justify-center">
        <div className="bg-gray-50 rounded-full w-[109px] h-[109px] flex items-center justify-center">
          <img src={`/assets/icons/${icon}.svg`} alt="" className="w-10 text-black" />
        </div>
      </div>
      <div className="col-span-7 lg:col-span-6">
        <div className="grid grid-cols-2 gap-5">{children}</div>
      </div>
      {footer && (
        <div className="col-span-7 space-y-5">
          <hr className="border-[#3A3A3A]" />
          {footer}
        </div>
      )}
    </div>
  )
}

// One label/value pair. `wide` spans the full row; `action` adds a button on the right.
export function ProfileField({ label, wide = false, action, children }) {
  const value = <span className="text-[#EAEAEA]">{children}</span>
  if (action) {
    return (
      <div className={`col-span-2 ${wide ? '' : 'lg:col-span-1'} flex items-center justify-between gap-3`}>
        <div className="flex flex-col">
          <span className="text-gray-200">{label}</span>
          {value}
        </div>
        {action}
      </div>
    )
  }
  return (
    <div className={`col-span-2 ${wide ? '' : 'lg:col-span-1'} flex flex-col`}>
      <span className="text-gray-200">{label}</span>
      {value}
    </div>
  )
}

// "Status Account: Active" line used as a section footer.
export function ProfileStatus({ label = 'Status Account', status }) {
  return (
    <div className="flex items-center justify-between">
      <p className="text-gray-200 mb-0">
        {label}: <StatusText status={status} />
      </p>
      <div className="hidden lg:block" />
    </div>
  )
}
