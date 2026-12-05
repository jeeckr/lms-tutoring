import { useState } from 'react'
import { hasErrors } from './validators.js'

// Tiny controlled-form helper. `validate(values)` returns an object of error messages (empty string = valid).
export default function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})

  const setValue = (name) => (value) => {
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => (prev[name] ? { ...prev, [name]: '' } : prev))
  }

  // Replaces several values at once (e.g. demo account autofill) and clears errors.
  const setAll = (next) => {
    setValues((prev) => ({ ...prev, ...next }))
    setErrors({})
  }

  // Runs validation; returns true when the form can be submitted.
  const check = () => {
    const next = validate(values)
    setErrors(next)
    return !hasErrors(next)
  }

  return { values, errors, setValue, setAll, check, setErrors }
}
