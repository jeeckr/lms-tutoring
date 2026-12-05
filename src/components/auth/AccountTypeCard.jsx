import { Link } from 'react-router-dom'
import ProfileGlyph from './ProfileGlyph.jsx'

export default function AccountTypeCard({ label, description, to }) {
  return (
    <Link to={to} className="w-full flex items-center gap-3 bg-black rounded-md p-5 py-6">
      <ProfileGlyph className="w-14 md:w-20" />
      <div className="flex flex-col items-start text-start">
        <h2 className="text-white">{label}</h2>
        <p className="text-sm text-zinc-500">{description}</p>
      </div>
    </Link>
  )
}
