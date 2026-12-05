import { useState } from 'react'
import Modal from '@/components/ui/Modal.jsx'
import ReplayTile from './ReplayTile.jsx'

// Replay player dialog with a "mark as watched" checkbox.
export default function ReplayVideoModal({ open, onClose, subject = 'Add Math', topic = 'Topic Name Here Long Long Topic Name' }) {
  const [watched, setWatched] = useState(false)

  return (
    <Modal open={open} onClose={onClose} className="max-w-[947px]!">
      <div className="bg-white text-black p-6 rounded-[20px] shadow-lg text-center">
        <h2 className="font-medium mb-1 text-[28px]">{subject}</h2>
        <p className="mb-3">{topic}</p>
        <ReplayTile height="h-[400px]" />
        <label className="mt-3 flex items-center justify-center bg-[#181818] rounded-[9px] py-2 cursor-pointer">
          <input
            type="checkbox"
            checked={watched}
            onChange={(e) => setWatched(e.target.checked)}
            className="w-6 h-6 rounded-lg bg-gray-100 border-gray-300"
          />
          <span className="ms-2 font-medium text-white text-[15px]">Mark as watched</span>
        </label>
        <button
          type="button"
          onClick={onClose}
          className="mt-4 bg-gray-50 hover:bg-gray-100 text-black font-semibold text-[16px] py-2 px-4 rounded-full w-full cursor-pointer"
        >
          Close
        </button>
      </div>
    </Modal>
  )
}
