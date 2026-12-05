import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { labelClass } from './fields.jsx'

const formatSize = (bytes) => {
  if (!bytes) return '0 KB'
  return bytes >= 1048576 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`
}

// Label + Upload button row followed by a drop area listing the chosen files.
// `files` is controlled by the parent (array of File), `onChange` receives the new array.
export default function DropzoneField({ label, files, onChange, accept, multiple = true }) {
  const onDrop = useCallback(
    (accepted) => onChange(multiple ? [...files, ...accepted] : accepted.slice(0, 1)),
    [files, multiple, onChange],
  )
  const { getRootProps, getInputProps, open } = useDropzone({ onDrop, accept, multiple, noClick: true })
  const hasFiles = files.length > 0
  const removeAt = (index) => onChange(files.filter((_, i) => i !== index))

  return (
    <>
      <div className="col-span-12 lg:col-span-6">
        <div className="w-full flex items-center justify-between">
          <span className={labelClass.replace('block ', '')}>{label}</span>
          <button
            type="button"
            onClick={open}
            className="bg-gray-50 hover:bg-gray-200 rounded-full text-sm px-8 py-3 w-full lg:w-[30%] lg:min-w-32 cursor-pointer"
          >
            <span className="text-black text-[16px] font-semibold">Upload</span>
          </button>
        </div>
      </div>
      <div className="col-span-12 lg:col-span-12">
        <div className="w-full">
          <div
            {...getRootProps({
              className: 'dropzone min-h-[150px] p-5 flex flex-wrap items-start gap-3 cursor-pointer',
              onClick: open,
            })}
          >
            <input {...getInputProps()} aria-label={label} />
            {!hasFiles && <p className="w-full self-center text-center text-gray-500">Drag and drop files here, or use the Upload button.</p>}
            {files.map((file, index) => (
              <div key={`${file.name}-${index}`} className="custom-preview relative w-[140px] gap-1 rounded-[10px]">
                <button
                  type="button"
                  className="delete-btn self-end cursor-pointer hover:opacity-70"
                  aria-label={`Remove ${file.name}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    removeAt(index)
                  }}
                >
                  <img src="/assets/icons/trash.svg" alt="" className="size-4" />
                </button>
                <span className="file-name" title={file.name}>{file.name}</span>
                <span className="text-[11px] text-gray-200">{formatSize(file.size)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
