import SectionHeading from './SectionHeading.jsx'
import ChildAvatar from './ChildAvatar.jsx'

// Left column of the parent home page. Clicking a child selects it; nothing selected = every card highlighted.
export default function ChildrenList({ items, selectedId, onSelect }) {
  return (
    <div className="w-full">
      <div>
        <SectionHeading>My Children</SectionHeading>
        <p className="text-sm text-zinc-500 mt-2">View progress for</p>
      </div>
      <div className="w-full space-y-5 pt-5">
        {items.map((child) => {
          const dimmed = selectedId && selectedId !== child.id
          return (
            <button
              key={child.id}
              type="button"
              onClick={() => onSelect(child.id)}
              aria-pressed={selectedId === child.id}
              className={`w-full flex items-center space-x-3 lg:space-x-5 rounded-md px-4 py-3 text-left ${
                dimmed ? 'bg-transparent border border-zinc-700' : 'bg-gray-700'
              }`}
            >
              <ChildAvatar />
              <div className="space-y-2">
                <p className="text-sm text-zinc-100">{child.name}</p>
                <p className="text-sm text-zinc-100">{child.grade}</p>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
