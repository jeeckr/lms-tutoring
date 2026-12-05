// Voucher / referral code field with a round "add" button.
export default function PromoInput({ id, label, type = 'text', placeholder, value, onChange, onApply }) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-end w-full gap-3">
      <label htmlFor={id} className="text-[#868484] lg:w-[200px]">{label}</label>
      <div className="flex items-center w-full lg:w-[60%] bg-gray-1000 border border-gray-950 rounded-[14px] overflow-hidden px-5">
        <button
          type="button"
          onClick={onApply}
          aria-label={`Apply ${label.toLowerCase()}`}
          className="flex items-center justify-center size-8 shrink-0 ml-2 rounded-full bg-white hover:bg-gray-200 text-black font-bold shadow cursor-pointer"
        >
          <img src="/assets/icons/plus.svg" alt="" />
        </button>
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 bg-gray-1000 text-gray-75 placeholder:text-gray-500 text-center px-4 py-3 focus:outline-hidden"
        />
      </div>
    </div>
  )
}
