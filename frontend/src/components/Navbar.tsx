import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { useState } from 'react'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`)
      setQuery('')
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-stone-50/90 dark:bg-stone-950/90 backdrop-blur border-b border-stone-200 dark:border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-6">
        <Link
          to="/"
          className="font-serif text-lg font-semibold tracking-tight text-stone-900 dark:text-stone-100 shrink-0"
        >
          The Collection
        </Link>

        <nav className="hidden sm:flex items-center gap-1 text-sm">
          {[
            { to: '/', label: 'Home' },
            { to: '/search', label: 'Browse' },
          ].map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-md transition-colors font-medium ${
                  isActive
                    ? 'text-stone-900 dark:text-stone-100 bg-stone-100 dark:bg-stone-800'
                    : 'text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <form onSubmit={handleSearch} className="flex-1 max-w-sm ml-auto">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search the collection…"
              className="w-full pl-9 pr-3 py-1.5 text-sm bg-stone-100 dark:bg-stone-800 border border-transparent focus:border-stone-300 dark:focus:border-stone-600 rounded-lg outline-none text-stone-900 dark:text-stone-100 placeholder:text-stone-400 transition-colors"
            />
          </div>
        </form>

        <ThemeToggle />
      </div>
    </header>
  )
}
