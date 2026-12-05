import { useState } from 'react'
import IconAction from './IconAction.jsx'
import { ProfileField } from './ProfileCard.jsx'

// Masked password with an eye button that reveals the (dummy) value.
export default function PasswordField({ masked, revealed }) {
  const [visible, setVisible] = useState(false)
  return (
    <ProfileField
      label="Password"
      action={
        <IconAction
          icon={visible ? 'eye' : 'eye-slash'}
          ariaLabel={visible ? 'Hide password' : 'Show password'}
          onClick={() => setVisible((v) => !v)}
        />
      }
    >
      {visible ? revealed : masked}
    </ProfileField>
  )
}
