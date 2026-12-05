// Title + counter on the left, rounded search box on the right (omit onSearch to hide it).
export default function ListToolbar({ title, count, search, onSearch }) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
      <div className="flex flex-col">
        <h6 className="text-[15px] text-gray-75 font-semibold">{title}</h6>
        <span className="text-[#8A8A8A]">{count}</span>
      </div>
      {onSearch && (
        <div className="flex items-center w-full lg:w-[350px] bg-white border border-gray-280 rounded-full px-2 py-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-black text-white mr-3">
            <img src="/assets/icons/search.svg" alt="" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            className="flex-1 bg-transparent text-gray-700 placeholder:text-[#A6A1A1] focus:outline-hidden"
            placeholder="Search"
            aria-label="Search"
          />
        </div>
      )}
    </div>
  )
}
