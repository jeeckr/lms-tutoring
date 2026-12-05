import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { labelClass } from './fields.jsx'

// Label + Upload button row followed by a drop area listing the chosen files.
// `files` is controlled by the parent (array of File), `onChange` receives the new array.
export default function DropzoneField({ label, files, onChange, accept, multiple = true }) {
  const onDrop = useCallback(
    (accepted) => onChange(multiple ? [...files, ...accepted] : accepted.slice(0, 1)),
    [files, multiple, onChange],
  )
  const { getRootProps, getInputProps, open } = useDropzone({ onDrop, accept, multiple, noClick: true })
  const removeAt = (index) => onChange(files.filter((_, i) => i !== index))

  return (
    <>
      <div className="col-span-12 lg:col-span-6">
        <div className="w-full flex items-center justify-between">
          <span className={labelClass.replace('block ', '')}>{label}</span>
          <button
            type="button"
            onClick={open}
            className="bg-gray-50 hover:bg-gray-200 rounded-full text-sm px-8 py-3 w-full lg:w-[30%]"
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
            {files.map((file, index) => (
              <div key={`${file.name}-${index}`} className="custom-preview relative w-[120px] rounded-[10px]">
                <button
                  type="button"
                  className="delete-btn self-end"
                  aria-label={`Remove ${file.name}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    removeAt(index)
                  }}
                >
                  <img src="/assets/icons/trash.svg" alt="" className="size-4" />
                </button>
                <span className="file-name" title={file.name}>{file.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
