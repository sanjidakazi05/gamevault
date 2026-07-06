import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="space-y-4 py-16 text-center">
      <p className="text-6xl" aria-hidden>
        🕹️
      </p>
      <h1 className="text-3xl font-bold tracking-tight">404 — Page not found</h1>
      <p className="text-slate-500 dark:text-slate-400">
        That route isn’t on the shelf.
      </p>
      <Link
        to="/"
        className="inline-block rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-violet-700"
      >
        Back to catalog
      </Link>
    </section>
  )
}
