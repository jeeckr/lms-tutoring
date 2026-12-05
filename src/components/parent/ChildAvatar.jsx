export default function ChildAvatar({ src }) {
  return (
    <div className="w-12 min-w-12 h-12 lg:w-16 lg:min-w-16 lg:h-16 shrink-0 overflow-hidden bg-white rounded-full">
      {src ? (
        <img src={src} alt="" className="w-full h-full object-cover object-top" />
      ) : (
        <div className="w-full h-full flex justify-center items-center">
          <img src="/assets/icons/user-black.svg" alt="" className="w-4 lg:w-6" />
        </div>
      )}
    </div>
  )
}
