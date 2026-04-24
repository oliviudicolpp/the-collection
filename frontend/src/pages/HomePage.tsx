import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { api } from '../api/client'
import ArtworkGrid from '../components/ArtworkGrid'
import Pagination from '../components/Pagination'

export default function HomePage() {
  const [page, setPage] = useState(1)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const { data, isFetching } = useQuery({
    queryKey: ['highlights', page],
    queryFn: () => api.getHighlights(page),
    staleTime: 5 * 60 * 1000,
  })

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`)
  }

  const handlePage = (p: number) => {
    setPage(p)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950">
      <div className="relative bg-stone-900 dark:bg-black text-white py-24 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-10 dark:opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500 to-transparent" />
        <div className="relative max-w-2xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-amber-400 mb-4">
            Metropolitan Museum of Art
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold mb-4 leading-tight">
            The Collection
          </h1>
          <p className="text-stone-400 text-lg mb-10">
            Explore over 470,000 works spanning 5,000 years of world culture.
          </p>
          <form onSubmit={handleSearch} className="flex gap-2 max-w-lg mx-auto">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search artworks, artists, cultures…"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-stone-400 outline-none focus:border-amber-400 focus:bg-white/15 transition-all text-sm"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-3 bg-amber-600 hover:bg-amber-500 rounded-xl text-sm font-semibold transition-colors shrink-0"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-baseline justify-between mb-8">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-stone-900 dark:text-stone-100">
              Highlighted Works
            </h2>
            <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
              A curated selection of the museum's most celebrated pieces
            </p>
          </div>
          {data && (
            <span className="text-sm text-stone-400 dark:text-stone-500">
              {data.total.toLocaleString()} works
            </span>
          )}
        </div>

        <ArtworkGrid artworks={data?.artworks ?? []} loading={isFetching} />

        {data && (
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            total={data.total}
            onPage={handlePage}
          />
        )}
      </div>
    </div>
  )
}
