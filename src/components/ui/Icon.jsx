import { Icon as Iconify } from '@iconify/react'

// Iconify icon (replaces <iconify-icon>). Usage: <Icon icon="majesticons:menu" width={22} />
export default function Icon({ icon, width = 20, height, className, ...rest }) {
  return <Iconify icon={icon} width={width} height={height ?? width} className={className} {...rest} />
}
