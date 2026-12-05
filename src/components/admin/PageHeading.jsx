// Page title (h1) with the toolbar row underneath (list header, back header...).
export default function PageHeading({ title, children }) {
  return (
    <div className="space-y-7 flex flex-col">
      <h1 className="text-gray-100 font-[600]">{title}</h1>
      {children}
    </div>
  )
}
