import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-primary text-white flex flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-gray-250">Page not found.</p>
      <Link to="/home" className="bg-gray-50 hover:bg-gray-200 rounded-full px-5 py-3 text-black font-semibold">
        Back to home
      </Link>
    </div>
  )
}
