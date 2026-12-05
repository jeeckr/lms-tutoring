// Controlled pill tab bar. The active segment is a rounded pill that sits inside the rounded container.
export default function TabBar({ items, value, onChange, className = '', buttonClass = '', labelClass = 'text-[15px]' }) {
  return (
    <div role="tablist" className={`flex gap-2 rounded-[21px] bg-black p-2 w-full ${className}`}>
      {items.map((item) => {
        const active = value === item.key
        return (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.key)}
            className={`flex-1 rounded-[14px] px-3 py-3 text-center cursor-pointer transition-colors ${
              active ? 'bg-[#232323] text-white' : 'text-[#717171] hover:text-white hover:bg-[#151515]'
            } ${buttonClass}`}
          >
            <span className={labelClass}>{item.label}</span>
          </button>
        )
      })}
    </div>
  )
}
