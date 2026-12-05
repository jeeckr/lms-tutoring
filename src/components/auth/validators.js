const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const required = (value, message) => (value.trim() ? '' : message)

export const validateEmail = (value) => {
  if (!value.trim()) return 'Email is required'
  return emailPattern.test(value) ? '' : 'Enter a valid email address'
}

export const validatePassword = (value) => {
  if (!value) return 'Password is required'
  return value.length >= 8 ? '' : 'Password must be at least 8 characters'
}

export const validateConfirm = (value, password) => {
  if (!value) return 'Please confirm your password'
  return value === password ? '' : 'Passwords do not match'
}

export const hasErrors = (errors) => Object.values(errors).some(Boolean)

// "jane@example.com" -> "j*****@example.com"
export const maskEmail = (email) => {
  if (!emailPattern.test(email || '')) return '*****@example.com'
  const [name, domain] = email.split('@')
  return `${name[0]}*****@${domain}`
}
