// White rounded card that holds every auth form / message.
// Pass `as="form"` (with onSubmit) to render the card itself as a form.
export default function AuthCard({ as: Tag = 'div', size = 'max-w-lg', className = '', children, ...rest }) {
  return (
    <Tag
      className={`w-full ${size} mx-auto bg-white text-black text-center shadow-lg rounded-2xl md:rounded-3xl px-5 py-8 md:p-10 lg:p-20 ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}
