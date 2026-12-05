// Simple controlled modal. Usage: <Modal open={open} onClose={() => setOpen(false)}>...</Modal>
export default function Modal({ open, onClose, children, className = '' }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70" onClick={onClose}>
      <div className={`relative w-full max-w-lg ${className}`} onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  )
}
