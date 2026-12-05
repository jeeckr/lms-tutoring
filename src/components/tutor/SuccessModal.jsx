import Modal from '@/components/ui/Modal.jsx'
import Button from '@/components/ui/Button.jsx'
import { tutorHome } from '@/data/tutor.js'

// Confirmation shown after a form is "submitted" (no backend in this demo).
export default function SuccessModal({ open, title, message, onClose }) {
  return (
    <Modal open={open} onClose={onClose} className="max-w-md">
      <div role="dialog" aria-modal="true" className="bg-gray-800 text-white rounded-[21px] p-8 text-center">
        <h6 className="text-[20px] text-gray-75 font-semibold mb-2">{title}</h6>
        <p className="text-gray-200 mb-8">{message}</p>
        <div className="flex flex-col lg:flex-row gap-3">
          <Button variant="outline" className="w-full" onClick={onClose}>Stay Here</Button>
          <Button to={tutorHome} className="w-full">Back To Dashboard</Button>
        </div>
      </div>
    </Modal>
  )
}
