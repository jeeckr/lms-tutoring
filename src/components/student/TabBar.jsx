// Controlled tab buttons. Visual states come from the global `.tab-btn` / `.active` classes.
export default function TabBar({ items, value, onChange, className = 'flex', buttonClass, labelClass = '' }) {
  return (
    <div className={className}>
      {items.map((item, index) => (
        <button
          key={item.key}
          type="button"
          onClick={() => onChange(item.key)}
          className={`tab-btn ${value === item.key ? 'active' : ''} ${buttonClass(index, items.length)}`}
        >
          <span className={labelClass}>{item.label}</span>
        </button>
      ))}
    </div>
  )
}

// Button classes for a two-tab bar whose outer top corners are rounded.
export const roundedTopTabClass = (index) =>
  `w-full px-2 py-4 text-center cursor-pointer ${index === 0 ? 'rounded-tl-[21px]' : 'rounded-tr-[21px]'}`
