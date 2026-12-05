// Full width pill button used to confirm forms.
export default function SubmitButton({ children, className = '', ...rest }) {
  return (
    <button
      type="button"
      className={`bg-gray-50 hover:bg-gray-200 rounded-full text-sm px-8 py-3 w-full cursor-pointer ${className}`}
      {...rest}
    >
      <span className="text-black text-[16px] font-semibold">{children}</span>
    </button>
  )
}
