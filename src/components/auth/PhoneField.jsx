import { useId } from 'react'

export default function PhoneField({ code, number, onCodeChange, onNumberChange, error }) {
  const id = useId()
  return (
    <div className="w-full text-left">
      <label htmlFor={id} className="text-sm text-zinc-500 pb-2">Phone Number</label>
      <div className="w-full grid grid-cols-10 gap-2">
        <input
          type="text"
          aria-label="Country code"
          value={code}
          onChange={(e) => onCodeChange(e.target.value)}
          className="w-full col-span-2 text-white placeholder-white bg-black rounded-md p-3"
          placeholder="+62"
        />
        <input
          id={id}
          type="tel"
          value={number}
          onChange={(e) => onNumberChange(e.target.value)}
          className="w-full col-span-8 text-white bg-black rounded-md p-3"
        />
      </div>
      {error && <p className="text-xs text-red-100 mt-1">{error}</p>}
    </div>
  )
}
