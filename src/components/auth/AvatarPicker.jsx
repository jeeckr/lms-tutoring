import { useEffect, useState } from 'react'
import Icon from '@/components/ui/Icon.jsx'

// Round photo picker for the student sign-up form (shows a preview of the chosen image).
export default function AvatarPicker() {
  const [preview, setPreview] = useState('')

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview) }, [preview])

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    if (file) setPreview(URL.createObjectURL(file))
  }

  return (
    <div className="w-full flex justify-center pt-10">
      <div className="group">
        <div className="relative w-20 h-20 flex justify-center items-center overflow-hidden transition-all duration-300 bg-black group-hover:bg-black/80 ring-1 ring-offset-2 ring-black rounded-full">
          {preview ? (
            <img src={preview} alt="Selected profile" className="w-full h-full object-cover" />
          ) : (
            <Icon icon="iconoir:camera" width={28} className="text-white" />
          )}
          <input
            type="file"
            accept="image/*"
            aria-label="Upload profile photo"
            onChange={handleFile}
            className="w-full h-full absolute inset-0 z-10 opacity-0"
          />
        </div>
      </div>
    </div>
  )
}
