import { Link, NavLink } from 'react-router-dom'
import { STATUSES, STATUS_LABELS } from '../types'

const linkBase =
  'rounded-md px-3 py-1.5 text-sm font-medium transition-colors'

// isActive comes from NavLink; it drives the visible active-state class swap.
function navClass({ isActive }: { isActive: boolean }) {
  return isActive
    ? `${linkBase} bg-violet-600 text-white shadow-sm`
    : `${linkBase} text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800`
}

export default function NavBar() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-2 gap-y-2 px-4 py-3 sm:px-6">
        <Link to="/" className="mr-1 flex items-center gap-2 text-lg font-bold">
          <span aria-hidden>🎮</span>
          <span>GameVault</span>
        </Link>

        <div className="flex flex-1 flex-wrap items-center gap-1">
          {/* `end` keeps Home inactive on every deeper route ("/" is a prefix
              of everything, so without `end` it would highlight everywhere). */}
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>
          {STATUSES.map((status) => (
            <NavLink key={status} to={`/list/${status}`} className={navClass}>
              {STATUS_LABELS[status]}
            </NavLink>
          ))}
          <NavLink to="/about" className={navClass}>
            About
          </NavLink>
        </div>
      </nav>
    </header>
  )
}
