const tones = {
  default: { row: 'bg-gray-925', dot: 'bg-black' },
  correct: { row: 'bg-green-900', dot: 'bg-green-100' },
  wrong: { row: 'bg-red-900', dot: 'bg-red-100' },
}

// Radio-style answer row. `tone` colours it when reviewing a submitted quiz.
export default function AnswerOption({ name, text, checked, onChange, tone = 'default', disabled = false }) {
  const { row, dot } = tones[tone]

  return (
    <label className={`flex items-center gap-3 ${row} text-white rounded-[15px] py-3 px-6 ${disabled ? 'cursor-default' : 'cursor-pointer hover:brightness-125'}`}>
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="hidden peer"
      />
      <span className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center peer-checked:border-white peer-checked:bg-white">
        <span className={`w-3 h-3 rounded-full ${dot}`} />
      </span>
      <span className="text-base">{text}</span>
    </label>
  )
}
