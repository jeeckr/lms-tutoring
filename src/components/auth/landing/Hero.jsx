import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <header className="relative w-full h-screen md:max-h-[800px] flex items-center font-inter overflow-hidden px-4">
      <img src="/assets/images/header-bg.svg" alt="" className="w-full absolute top-0 right-0 -z-10" />
      <div className="w-full max-w-screen-lg mx-auto space-y-3">
        <h1 className="text-4xl md:text-7xl font-bold">Hello, there!</h1>
        <p className="md:text-2xl font-normal max-w-2xl">
          Welcome to NovaLearn+ live tuition, the friendliest online tutoring platform for every student
        </p>
        <Link to="/create-account" className="inline-flex justify-center items-center border-2 rounded-full px-6 py-1.5">
          Get Started
        </Link>
      </div>
    </header>
  )
}
