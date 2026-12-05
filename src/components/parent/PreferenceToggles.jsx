import { useState } from 'react'
import Icon from '@/components/ui/Icon.jsx'
import { preferenceOptions } from '@/data/parent.js'

function Toggle({ on, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={`relative w-full sm:w-32 h-10 flex items-center rounded-full transition-colors ${on ? 'bg-green-500' : 'bg-zinc-500'}`}
    >
      <span
        className={`absolute top-1 w-8 h-8 rounded-full bg-white transition-all ${on ? 'right-1' : 'left-1'}`}
      />
    </button>
  )
}

export default function PreferenceToggles() {
  const [enabled, setEnabled] = useState(() =>
    Object.fromEntries(preferenceOptions.map((p) => [p.key, p.defaultOn])),
  )

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-3 pt-5">
      {preferenceOptions.map((p) => (
        <div
          key={p.key}
          className="w-full md:col-span-2 flex flex-col md:flex-row space-y-3 md:space-y-0 justify-between items-center md:space-x-5 p-5 md:p-10"
        >
          <div className="w-full md:w-auto flex justify-start items-center space-x-3 md:space-x-5">
            <Icon icon={p.icon} width={32} />
            <div>
              <h3>{p.title}</h3>
              <span className="text-sm text-zinc-500">{p.description}</span>
            </div>
          </div>
          <div className="w-full md:w-auto flex justify-end items-center">
            <Toggle
              on={enabled[p.key]}
              label={p.title}
              onChange={(value) => setEnabled((prev) => ({ ...prev, [p.key]: value }))}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
