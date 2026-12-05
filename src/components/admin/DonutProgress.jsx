const RADIUS = 45
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

// Circular progress ring with the percentage in the middle.
export default function DonutProgress({ value }) {
  return (
    <div className="relative">
      <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100" role="img" aria-label={`${value}%`}>
        <circle cx="50" cy="50" r={RADIUS} stroke="rgba(255,255,255,0.15)" strokeWidth="10" fill="none" />
        <circle
          cx="50"
          cy="50"
          r={RADIUS}
          stroke="#8B5CF6"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - value / 100)}
          fill="none"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <p className="text-xl font-bold">{value}%</p>
      </div>
    </div>
  )
}
