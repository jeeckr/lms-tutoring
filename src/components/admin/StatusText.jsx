const TONE_CLASSES = {
  green: 'text-green-100',
  red: 'text-[#FF2147]',
  amber: 'text-[#B77100]',
  orange: 'text-[#EF9313]',
}

const TONE_BY_STATUS = {
  Active: 'green',
  Paid: 'green',
  Completed: 'green',
  Complete: 'green',
  Attend: 'green',
  Resolved: 'green',
  Uploaded: 'green',
  Enable: 'green',
  Low: 'green',
  Suspend: 'red',
  Overdue: 'red',
  Unpaid: 'red',
  Absent: 'red',
  Expired: 'red',
  Cancelled: 'red',
  Disable: 'red',
  High: 'red',
  Ongoing: 'orange',
  Refunded: 'orange',
  'In Progress': 'orange',
  Medium: 'orange',
  Pending: 'amber',
}

// Colored status label. The tone is derived from the label unless `tone` is passed.
export default function StatusText({ status, tone, className = '' }) {
  const color = TONE_CLASSES[tone ?? TONE_BY_STATUS[status]] ?? ''
  return <span className={`${color} ${className}`.trim()}>{status}</span>
}
