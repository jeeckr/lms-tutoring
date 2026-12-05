import Button from '@/components/ui/Button.jsx'

// List title and count on the left, primary action button on the right.
export default function ListToolbar({ title, count, actionLabel, actionTo }) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
      <div>
        <h6 className="font-[600]">{title}</h6>
        <p className="text-[#8a8a8a]">{count}</p>
      </div>
      {actionLabel && (
        <Button to={actionTo} className="w-full lg:w-[200px]">
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
