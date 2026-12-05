import Button from '@/components/ui/Button.jsx'

export default function ActiveSubscriptionCard({ total, moreTo }) {
  return (
    <div className="rounded-[21px] border border-white p-5 flex flex-col items-center justify-center">
      <p className="text-gray-100">Active Subscription</p>
      <p className="text-[42px] font-medium my-3">{total}</p>
      <Button to={moreTo} className="w-full lg:w-[150px]">
        View More
      </Button>
    </div>
  )
}
