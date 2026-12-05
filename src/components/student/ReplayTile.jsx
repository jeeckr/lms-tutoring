// Black "play" tile that opens a replay video.
export default function ReplayTile({ label, labelClass = 'text-white', height = 'h-[250px]', onClick }) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => e.key === 'Enter' && onClick?.()}
      className={`flex flex-col items-center justify-center gap-3 bg-black rounded-[21px] border border-gray-850 hover:border-white/60 transition-colors ${height} ${onClick ? 'cursor-pointer' : ''}`}
    >
      <img src="/assets/icons/replay.svg" alt="Play replay" className="w-16" />
      {label && <span className={`text-[12px] ${labelClass}`}>{label}</span>}
    </div>
  )
}
