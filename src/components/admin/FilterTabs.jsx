// Segmented filter (pills). The active segment is a rounded pill that sits inside the rounded container.
// With many options it falls back to a select.
export default function FilterTabs({ label, options, value, onChange }) {
  if (options.length > 5) {
    return (
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 rounded-full border border-white/15 bg-white/5 px-5 text-sm text-gray-100 cursor-pointer focus:outline-hidden [&>option]:text-black"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    )
  }
  return (
    <div role="tablist" aria-label={label} className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-full border border-white/15 bg-white/5 p-1">
      {options.map((option) => {
        const active = option === value
        return (
          <button
            key={option}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option)}
            className={`rounded-full px-4 py-2 text-sm font-medium leading-none cursor-pointer transition-colors ${
              active ? 'bg-white text-black' : 'text-gray-200 hover:bg-white/10 hover:text-white'
            }`}
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}
