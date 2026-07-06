import type { ReactNode } from 'react'

type Props = {
  title: string
  detail?: string
  tone?: 'info' | 'error'
  icon?: string
  action?: ReactNode
}

// Reusable box for error / empty / not-found states so every page renders a
// consistent, non-crashing message.
export default function StateMessage({
  title,
  detail,
  tone = 'info',
  icon,
  action,
}: Props) {
  const toneClass =
    tone === 'error'
      ? 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
      : 'border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'

  return (
    <div className={`rounded-xl border p-8 text-center ${toneClass}`}>
      {icon && (
        <p className="text-4xl" aria-hidden>
          {icon}
        </p>
      )}
      <p className="mt-2 font-medium">{title}</p>
      {detail && <p className="mt-1 text-sm opacity-80">{detail}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
