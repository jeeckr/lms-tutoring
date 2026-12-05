import Button from '@/components/ui/Button.jsx'

// Summary card on the report overview: title, content and a link to the full report.
export default function ReportCard({ title, actionLabel, to, className = '', children }) {
  return (
    <div className={`rounded-[20px] border border-[#2A2A2A] bg-[#1A1A1A] p-5 lg:p-7 flex flex-col ${className}`}>
      <p className="text-gray-100">{title}</p>
      {children}
      <div className="mt-6">
        <Button to={to} className="w-full">
          {actionLabel}
        </Button>
      </div>
    </div>
  )
}

// Icon + bold value, e.g. quiz icon and "89%".
export function ReportMetric({ label, icon, value, className = 'mt-1' }) {
  return (
    <div>
      <p className="text-gray-200">{label}</p>
      <div className={`${className} flex items-center gap-2`}>
        <img src={`/assets/icons/${icon}.svg`} alt="" className="size-6" />
        <span className="text-white font-semibold">{value}</span>
      </div>
    </div>
  )
}
