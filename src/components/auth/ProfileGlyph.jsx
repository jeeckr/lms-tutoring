// Stacked-bars "progress" glyph used on the account type cards and the welcome screens.
export default function ProfileGlyph({ stroke = '#F2F2F2', className = '' }) {
  const props = { stroke, strokeOpacity: 0.75, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }
  return (
    <svg className={className} viewBox="0 0 32 33" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M20.2622 15.8823L27.5433 12.6658V28.9472H20.2622V15.8823Z" {...props} />
      <path d="M11.1606 11.8616L15.7114 18.2947L20.2622 15.8823V28.9444H11.1606V11.8616Z" {...props} />
      <path d="M3.87939 15.0781L11.1606 11.8616V28.947H3.87939V15.0781Z" {...props} />
      <path d="M29.348 4.05713L17.8075 11.4344L12.5015 5.23006L3.00781 10.1079" {...props} />
      <path d="M23.6104 3.08154L29.3478 4.03778L28.3917 9.77523" {...props} />
    </svg>
  )
}
