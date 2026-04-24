import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { api } from '../api/client'
import type { SearchFilters } from '../types'
import ArtworkGrid from '../components/ArtworkGrid'
import FilterPanel from '../components/FilterPanel'
import Pagination from '../components/Pagination'

export default function SearchPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const [inputValue, setInputValue] = useState(searchParams.get('q') ?? '')
  const [page, setPage] = useState(1)
  const [filters, setFilters] = useState<SearchFilters>({
    q: searchParams.get('q') ?? '',
    hasImages: true,
  })

  useEffect(() => {
    const q = searchParams.get('q') ?? ''
    setInputValue(q)
    setFilters(f => ({ ...f, q }))
    setPage(1)
  }, [searchParams])

  const hasQuery = !!filters.q.trim()
  const hasFilters =
    !!filters.departmentId || !!filters.isHighlight || !!filters.isOnView ||
    !!filters.hasImages || !!filters.medium || !!filters.geoLocation ||
    !!filters.dateBegin || !!filters.dateEnd

  const useSearch = hasQuery || hasFilters

  const { data, isFetching, error } = useQuery({
    queryKey: useSearch ? ['search', filters, page] : ['highlights', page],
    queryFn: () =>
      useSearch
        ? api.search(filters, page)
        : api.getHighlights(page),
    staleTime: 2 * 60 * 1000,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const q = inputValue.trim()
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search')
  }

  const handlePage = (p: number) => {
    setPage(p)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleFilters = (f: SearchFilters) => {
    setFilters(f)
    setPage(1)
  }

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950">
      <div className="border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 px-4 sm:px-6 py-6">
        <div className="max-w-7xl mx-auto space-y-4">
          <form onSubmit={handleSubmit} className="flex gap-2 max-w-2xl">
            <div className="relative flex-1">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                placeholder="Search artworks, artists, cultures…"
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 placeholder:text-stone-400 outline-none focus:border-stone-400 dark:focus:border-stone-500 transition-colors"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 rounded-lg text-sm font-semibold hover:bg-stone-700 dark:hover:bg-stone-200 transition-colors shrink-0"
            >
              Search
            </button>
          </form>

          <FilterPanel filters={filters} onChange={handleFilters} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {error ? (
          <div className="flex flex-col items-center justify-center py-24 text-red-500">
            <p className="font-serif text-xl mb-2">Something went wrong</p>
            <p className="text-sm opacity-70">{(error as Error).message}</p>
          </div>
        ) : (
          <>
            {data && (
              <p className="text-sm text-stone-500 dark:text-stone-400 mb-6">
                {useSearch
                  ? `${data.total.toLocaleString()} results${filters.q ? ` for "${filters.q}"` : ''}`
                  : `Showing ${data.total.toLocaleString()} highlighted works`}
              </p>
            )}

            <ArtworkGrid artworks={data?.artworks ?? []} loading={isFetching} />

            {data && (
              <Pagination
                page={data.page}
                totalPages={data.totalPages}
                total={data.total}
                onPage={handlePage}
              />
            )}
          </>
        )}
      </div>
    </div>
  )
}
