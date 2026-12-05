import Icon from '@/components/ui/Icon.jsx'
import { demoAccounts } from '@/data/auth.js'

// Quick-fill panel for the demo: one button per role. `selected` is the email currently in the form.
export default function DemoAccounts({ selected, onSelect }) {
  return (
    <section className="w-full max-w-lg mx-auto mt-6 rounded-2xl md:rounded-3xl bg-white/10 backdrop-blur border border-white/20 p-5 md:p-6">
      <h2 className="text-base md:text-lg font-semibold text-white">Demo accounts</h2>
      <p className="text-sm text-gray-250 mb-4">Click an account to fill the login form, then press Login.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {demoAccounts.map((account) => {
          const active = selected === account.email
          return (
            <button
              key={account.role}
              type="button"
              onClick={() => onSelect(account)}
              className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition ${
                active ? 'bg-white text-black border-white' : 'bg-black/40 text-white border-white/20 hover:bg-white/10'
              }`}
            >
              <Icon icon={account.icon} width={26} />
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{account.role}</span>
                <span className={`block text-xs truncate ${active ? 'text-zinc-500' : 'text-gray-250'}`}>{account.email}</span>
              </span>
            </button>
          )
        })}
      </div>
      <p className="text-xs text-gray-250 mt-4">
        Password for all demo accounts: <span className="font-semibold text-white">demo1234</span>
      </p>
    </section>
  )
}
