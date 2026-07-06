import { Link, useParams } from 'react-router-dom'

export default function DetailPage() {
  // useParams always returns strings — convert to a number for the id.
  const { id } = useParams()
  const itemId = Number(id)

  return (
    <section className="space-y-4">
      <Link
        to="/"
        className="text-sm font-medium text-violet-600 hover:underline dark:text-violet-400"
      >
        ← Back to catalog
      </Link>
      <h1 className="text-2xl font-bold tracking-tight">Item #{itemId}</h1>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Item details load from json-server in the next step.
      </p>
    </section>
  )
}
