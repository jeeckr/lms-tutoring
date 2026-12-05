// Round white carousel / pager arrow. Always a perfect circle, greyed out when `disabled`.
export default function ArrowButton({ direction = 'left', size = 'size-10', onClick, disabled = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === 'left' ? 'Previous' : 'Next'}
      className={`${size} shrink-0 grow-0 aspect-square p-0 bg-white hover:bg-gray-200 rounded-full flex items-center justify-center cursor-pointer transition-colors disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-white`}
    >
      <img src={`/assets/icons/angle-${direction}.svg`} alt="" className="size-3 shrink-0" />
    </button>
  )
}
