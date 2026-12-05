import StatusText from './StatusText.jsx'

// Rounded card listing people / meta data (tutor, subject, account status...).
export default function SummaryCard({ children }) {
  return <div className="rounded-[20px] border border-[#2A2A2A] p-5 lg:p-7 space-y-5">{children}</div>
}

// Row with a round avatar icon (or an empty spacer when `icon` is omitted).
export function SummaryRow({ icon, image, label, children }) {
  return (
    <div className="flex items-start gap-4">
      {image ? (
        <img src={image} alt="" className="w-10 h-10 rounded-full object-cover object-top bg-white shrink-0" />
      ) : icon ? (
        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0">
          <img src={`/assets/icons/${icon}.svg`} alt="" className="w-5 h-5" />
        </div>
      ) : (
        <div className="w-10 h-10 shrink-0" />
      )}
      <div className="flex-1 min-w-0">
        <p className="text-gray-200">{label}</p>
        <p className="text-gray-75">{children}</p>
      </div>
    </div>
  )
}

// Row with several label/value pairs side by side (subject, class group...).
export function SummaryPairs({ items }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 shrink-0" />
      <div className="flex-1 grid grid-cols-4 gap-3 lg:gap-0">
        {items.map(([label, value]) => (
          <div key={label} className="col-span-4 md:col-span-2 lg:col-span-1">
            <p className="text-gray-200">{label}</p>
            <p className="text-gray-75">{value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export function SummaryDivider() {
  return <hr className="border-[#3A3A3A]" />
}

export function SummaryStatus({ status }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-10 h-5" />
      <div className="flex items-center justify-between">
        <p className="text-gray-200 mb-0">
          Status Account: <StatusText status={status} />
        </p>
        <div className="hidden lg:block" />
      </div>
    </div>
  )
}
