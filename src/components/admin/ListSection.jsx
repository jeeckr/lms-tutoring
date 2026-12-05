import SearchBox from './SearchBox.jsx'

// Search box + table area used under every list heading.
export default function ListSection({ query, onQueryChange, children }) {
  return (
    <div className="space-y-10 divide-y divide-gray-200">
      <div className="space-y-5">
        <SearchBox value={query} onChange={onQueryChange} />
        {children}
      </div>
    </div>
  )
}
