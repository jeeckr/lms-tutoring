import Icon from '@/components/ui/Icon.jsx'
import AuthCard from './AuthCard.jsx'
import AuthButton from './AuthButton.jsx'
import ProfileGlyph from './ProfileGlyph.jsx'

function FeatureIcon({ icon }) {
  if (icon === 'chart') return <ProfileGlyph stroke="#262626" className="w-10" />
  return <Icon icon={icon} width={34} className="text-zinc-800" />
}

// "Welcome, parent!" success screen with a short list of what the account can do.
export default function WelcomeCard({ image, title, subtitle, features, to }) {
  return (
    <AuthCard>
      <div className="flex justify-center mb-4 mt-4">
        <img src={image} alt="" className="h-20" />
      </div>
      <h1 className="text-xl md:text-3xl">{title}</h1>
      <p className="text-sm md:text-base py-2">{subtitle}</p>
      <div className="w-full space-y-5 md:space-y-8 text-left py-5">
        {features.map((f) => (
          <div key={f.text} className="w-full flex items-center gap-5">
            <div className="w-12 flex justify-center items-center">
              <FeatureIcon icon={f.icon} />
            </div>
            <p className="text-sm text-zinc-500">{f.text}</p>
          </div>
        ))}
      </div>
      <div className="w-full space-y-3 py-3 pt-5">
        <AuthButton to={to}>Back To Home</AuthButton>
      </div>
    </AuthCard>
  )
}
