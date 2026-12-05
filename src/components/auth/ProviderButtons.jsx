import { Link } from 'react-router-dom'
import Icon from '@/components/ui/Icon.jsx'
import AuthButton from './AuthButton.jsx'

const providerClass =
  'w-full flex justify-center items-center space-x-2 text-sm md:text-base bg-white border border-zinc-300 rounded-lg p-3'

// "Continue with email / Apple / Google" block shared by the create-account and login entry screens.
// `bottom` is the "Already have an account?" / "Don't have an account?" line.
export default function ProviderButtons({ emailTo, bottom }) {
  return (
    <div className="w-full space-y-3 py-3 pt-5">
      <AuthButton to={emailTo}>Continue With Email</AuthButton>
      <p>or</p>
      <a href="#" className={providerClass}>
        <Icon icon="duo-icons:apple" width={22} />
        <span>Continue With Apple</span>
      </a>
      <a href="#" className={providerClass}>
        <Icon icon="devicon:google" className="w-5" />
        <span>Continue With Google</span>
      </a>
      <p className="text-sm md:text-base">
        By continuing, you agree to our <Link to="#" className="underline hover:text-zinc-500">Privacy Policy</Link> and{' '}
        <Link to="#" className="underline hover:text-zinc-500">Terms and Conditions</Link>
      </p>
      <p className="text-sm md:text-base">
        {bottom.text} <Link to={bottom.to} className="underline hover:text-zinc-500">{bottom.link}</Link>
      </p>
    </div>
  )
}
