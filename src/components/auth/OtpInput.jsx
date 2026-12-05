import { useRef } from 'react'

// Row of single-digit inputs. Focus advances on input and goes back on Backspace; paste fills the row.
export default function OtpInput({ value, onChange, length }) {
  const refs = useRef([])
  const digits = Array.from({ length }, (_, i) => value[i] || '')

  const update = (next) => onChange(next.join('').slice(0, length))

  const handleChange = (index, raw) => {
    const clean = raw.replace(/\D/g, '')
    if (!clean) return
    const next = [...digits]
    next[index] = clean[clean.length - 1]
    update(next)
    if (index < length - 1) refs.current[index + 1]?.focus()
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      e.preventDefault()
      const next = [...digits]
      if (next[index]) {
        next[index] = ''
        update(next)
      } else if (index > 0) {
        next[index - 1] = ''
        update(next)
        refs.current[index - 1]?.focus()
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      refs.current[index - 1]?.focus()
    } else if (e.key === 'ArrowRight' && index < length - 1) {
      refs.current[index + 1]?.focus()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length)
    if (!pasted) return
    onChange(pasted)
    refs.current[Math.min(pasted.length, length - 1)]?.focus()
  }

  return (
    <div className="w-full grid grid-cols-6 gap-3" onPaste={handlePaste}>
      {digits.map((digit, i) => (
        <input
          key={i}
          ref={(el) => { refs.current[i] = el }}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={1}
          aria-label={`Digit ${i + 1}`}
          value={digit}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onFocus={(e) => e.target.select()}
          className="w-full text-black text-center border border-black rounded-md p-3"
        />
      ))}
    </div>
  )
}
