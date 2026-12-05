import Button from '@/components/ui/Button.jsx'
import Modal from '@/components/ui/Modal.jsx'

// Confirmation dialog (delete, refund, cancel...). `danger` renders the confirm button in red.
export default function ConfirmModal({ open, title, message, confirmLabel = 'Confirm', danger = false, onConfirm, onClose }) {
  return (
    <Modal open={open} onClose={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} className="rounded-[20px] border border-[#2A2A2A] bg-[#1A1A1A] p-6 text-white space-y-5">
        <div className="space-y-2">
          <h6 className="text-gray-100 font-[600]">{title}</h6>
          <p className="text-gray-200">{message}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button variant="outline" className="flex-1" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant={danger ? 'dark' : 'light'}
            className={`flex-1 ${danger ? 'bg-[#FF2147]! hover:bg-red-700! text-white' : ''}`}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
