// Round white carousel / pager arrow.
export default function ArrowButton({ direction = 'left', size = 'w-10 h-10', onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === 'left' ? 'Previous' : 'Next'}
      className={`bg-white rounded-full ${size} flex items-center justify-center cursor-pointer`}
    >
      <img src={`/assets/icons/angle-${direction}.svg`} alt="" className="size-3" />
    </button>
  )
}
