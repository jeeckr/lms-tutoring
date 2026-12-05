export default function SearchBox({ value, onChange, placeholder = 'Search' }) {
  return (
    <div className="flex items-center w-full lg:w-[350px] bg-white border border-gray-280 rounded-full px-2 py-2">
      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-black text-white mr-3">
        <img src="/assets/icons/search.svg" alt="" />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={placeholder}
        className="flex-1 bg-transparent text-gray-700 placeholder:text-[#A6A1A1] focus:outline-hidden"
        placeholder={placeholder}
      />
    </div>
  )
}
