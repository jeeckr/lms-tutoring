const arrowButton =
  'bg-white hover:bg-gray-200 rounded-full size-10 shrink-0 flex items-center justify-center cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white'

export default function Pagination({ page, pageCount, onChange }) {
  return (
    <div className="flex items-center justify-center lg:justify-end gap-5 pb-4">
      <span className="text-gray-200">Page</span>
      <button type="button" className={arrowButton} disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Previous page">
        <img src="/assets/icons/angle-left.svg" alt="" className="size-3" />
      </button>
      <div className="bg-gray-1000 border border-gray-950 text-gray-75 rounded-[14px] px-8 py-3">{page}</div>
      <button type="button" className={arrowButton} disabled={page >= pageCount} onClick={() => onChange(page + 1)} aria-label="Next page">
        <img src="/assets/icons/angle-right.svg" alt="" className="size-3" />
      </button>
      <span className="text-gray-200">of {pageCount}</span>
    </div>
  )
}
