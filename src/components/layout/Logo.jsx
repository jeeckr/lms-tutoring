// `tone="light"` is the white wordmark for dark backgrounds.
export default function Logo({ className = 'h-16', tone = 'dark' }) {
  return <img src={tone === 'light' ? '/logo-light.svg' : '/logo.svg'} alt="NovaLearn+ tutoring" className={className} />
}
