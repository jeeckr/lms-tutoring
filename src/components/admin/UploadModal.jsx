import { useState } from 'react'
import { useDropzone } from 'react-dropzone'
import Button from '@/components/ui/Button.jsx'
import Modal from '@/components/ui/Modal.jsx'

// Upload / replace a file for a replay or notes item (drag & drop). Nothing is sent anywhere.
export default function UploadModal({ open, title, accept, onClose }) {
  const [files, setFiles] = useState([])
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept,
    maxFiles: 1,
    onDrop: setFiles,
  })

  const close = () => {
    setFiles([])
    onClose()
  }

  return (
    <Modal open={open} onClose={close}>
      <div role="dialog" aria-modal="true" aria-label={title} className="rounded-[20px] border border-[#2A2A2A] bg-[#1A1A1A] p-6 text-white space-y-5">
        <h6 className="text-gray-100 font-[600]">{title}</h6>
        <div
          {...getRootProps()}
          className={`flex flex-col items-center justify-center gap-3 rounded-[12px] border border-dashed p-8 text-center cursor-pointer ${
            isDragActive ? 'border-white bg-white/10' : 'border-white/30'
          }`}
        >
          <input {...getInputProps()} />
          <img src="/assets/icons/video-upload.svg" alt="" className="size-10" />
          <p className="text-gray-200">
            {files.length ? files[0].name : 'Drag and drop a file here, or click to browse'}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button variant="outline" className="flex-1" onClick={close}>
            Cancel
          </Button>
          <Button className="flex-1" onClick={close}>
            Save
          </Button>
        </div>
      </div>
    </Modal>
  )
}
