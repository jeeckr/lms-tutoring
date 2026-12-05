import SearchBox from './SearchBox.jsx'

// Search box (+ optional filter control) and table area used under every list heading.
export default function ListSection({ query, onQueryChange, filters, children }) {
  return (
    <div className="space-y-6 pb-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <SearchBox value={query} onChange={onQueryChange} />
        {filters}
      </div>
      {children}
    </div>
  )
}
