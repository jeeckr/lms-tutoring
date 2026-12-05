// Big page title block: illustration + eyebrow + H1, optional breadcrumb on the right.
export default function PageHeader({ eyebrow, title, image, breadcrumb, children }) {
  return (
    <div className="flex flex-col lg:flex-row justify-between gap-5 lg:items-end border-b border-white/10">
      <div className="flex items-center gap-3">
        {image && <img src={image} alt="" className="w-28" />}
        <div>
          <span className="text-gray-250">{eyebrow}</span>
          <h1 className="text-4xl font-bold tracking-tight text-white">{title}</h1>
        </div>
      </div>
      {breadcrumb && <div className="flex items-center gap-1 mb-3 text-[15px] font-medium text-gray-910">{breadcrumb}</div>}
      {children}
    </div>
  )
}
