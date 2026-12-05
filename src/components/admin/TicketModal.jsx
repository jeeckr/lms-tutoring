import Button from '@/components/ui/Button.jsx'
import Modal from '@/components/ui/Modal.jsx'

const FIELDS = [
  ['User Name', 'user'],
  ['User Type', 'userType'],
  ['Category', 'category'],
  ['Priority', 'priority'],
  ['Status', 'status'],
  ['Created On', 'createdOn'],
]

// Read-only summary of a support ticket.
export default function TicketModal({ ticket, onClose }) {
  return (
    <Modal open={Boolean(ticket)} onClose={onClose}>
      {ticket && (
        <div role="dialog" aria-modal="true" aria-label={`Ticket ${ticket.code}`} className="rounded-[20px] border border-[#2A2A2A] bg-[#1A1A1A] p-6 text-white space-y-5">
          <h6 className="text-gray-100 font-[600]">Ticket {ticket.code}</h6>
          <dl className="space-y-3">
            {FIELDS.map(([label, key]) => (
              <div key={key} className="flex flex-col">
                <dt className="text-gray-200">{label}</dt>
                <dd className="text-gray-75">{ticket[key]}</dd>
              </div>
            ))}
          </dl>
          <Button className="w-full" onClick={onClose}>
            Close
          </Button>
        </div>
      )}
    </Modal>
  )
}
