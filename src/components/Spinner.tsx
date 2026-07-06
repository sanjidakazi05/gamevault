// Loading indicator shown while a query is in flight.
export default function Spinner({ label = 'Loading…' }: { label?: string }) {
  return (
    <div
      role="status"
      className="flex flex-col items-center justify-center gap-3 py-16 text-slate-500 dark:text-slate-400"
    >
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-violet-600 dark:border-slate-700 dark:border-t-violet-400" />
      <span className="text-sm">{label}</span>
    </div>
  )
}
