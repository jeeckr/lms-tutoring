import { Link } from 'react-router-dom'
import Icon from '@/components/ui/Icon.jsx'
import SectionHeading from './SectionHeading.jsx'
import ChildAvatar from './ChildAvatar.jsx'

function LinkedChildCard({ child }) {
  return (
    <div className="w-full md:col-span-2 bg-gray-700 rounded-md px-4 py-3">
      <div className="w-full flex items-center space-x-3 lg:space-x-5">
        <ChildAvatar src={child.avatar} />
        <p className="text-sm text-zinc-100">{child.name}</p>
      </div>
      <div className="w-full flex flex-row sm:flex-col lg:flex-row justify-between items-center space-y-2 lg:space-y-0 pt-5">
        <p className="text-sm text-zinc-500">{child.grade}</p>
        <Link
          to={`/parent/home?child=${child.id}`}
          className="w-auto inline-flex justify-center items-center space-x-2 text-sm bg-white text-black border border-zinc-300 rounded-full px-10 py-3 transition hover:bg-zinc-200"
        >
          <span>View Progress</span>
        </Link>
      </div>
    </div>
  )
}

export default function LinkedChildren({ items }) {
  return (
    <div className="w-full pt-10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <SectionHeading>Linked Children</SectionHeading>
      </div>
      <div className="w-full grid grid-cols-1 md:grid-cols-6 gap-5 pt-5">
        {items.map((child) => (
          <LinkedChildCard key={child.id} child={child} />
        ))}
        <button
          type="button"
          className="w-full flex flex-col justify-center items-center space-y-3 hover:bg-gray-700 border border-gray-700 rounded-md px-4 py-6 cursor-pointer transition"
        >
          <span className="w-14 h-14 flex justify-center items-center bg-white text-black rounded-full">
            <Icon icon="ic:round-plus" width={24} />
          </span>
          <span className="text-sm text-white text-center">Link Another Child</span>
        </button>
      </div>
    </div>
  )
}
