import { useQuery } from '@tanstack/react-query'
import { SlidersHorizontal, X } from 'lucide-react'
import { useState } from 'react'
import { api } from '../api/client'
import type { SearchFilters } from '../types'

interface Props {
  filters: SearchFilters
  onChange: (f: SearchFilters) => void
}

export default function FilterPanel({ filters, onChange }: Props) {
  const [open, setOpen] = useState(false)

  const { data } = useQuery({
    queryKey: ['departments'],
    queryFn: () => api.getDepartments(),
    staleTime: Infinity,
  })

  const departments = data?.departments ?? []

  const update = (patch: Partial<SearchFilters>) => onChange({ ...filters, ...patch })

  const isActive =
    !!filters.departmentId ||
    !!filters.isHighlight ||
    !!filters.isOnView ||
    !!filters.hasImages ||
    !!filters.medium ||
    !!filters.geoLocation ||
    !!filters.dateBegin ||
    !!filters.dateEnd

  const clear = () =>
    onChange({
      q: filters.q,
      departmentId: undefined,
      isHighlight: undefined,
      isOnView: undefined,
      hasImages: undefined,
      medium: undefined,
      geoLocation: undefined,
      dateBegin: undefined,
      dateEnd: undefined,
    })

  return (
    <div>
      <button
        onClick={() => setOpen(o => !o)}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
          isActive
            ? 'border-amber-600 text-amber-700 dark:text-amber-500 bg-amber-50 dark:bg-amber-950/30'
            : 'border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-400 hover:border-stone-300 dark:hover:border-stone-600'
        }`}
      >
        <SlidersHorizontal size={15} />
        Filters
        {isActive && (
          <span className="bg-amber-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
            !
          </span>
        )}
      </button>

      {open && (
        <div className="mt-3 p-5 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-xl shadow-lg space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-stone-900 dark:text-stone-100 text-sm">Filter results</h3>
            <div className="flex items-center gap-2">
              {isActive && (
                <button onClick={clear} className="text-xs text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 underline">
                  Clear all
                </button>
              )}
              <button onClick={() => setOpen(false)} className="text-stone-400 hover:text-stone-700 dark:hover:text-stone-200">
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1.5 uppercase tracking-wide">
                Department
              </label>
              <select
                value={filters.departmentId ?? ''}
                onChange={e => update({ departmentId: e.target.value ? Number(e.target.value) : undefined })}
                className="w-full text-sm rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 px-3 py-2 outline-none focus:border-stone-400 dark:focus:border-stone-500 transition-colors"
              >
                <option value="">All departments</option>
                {departments.map(d => (
                  <option key={d.departmentId} value={d.departmentId}>
                    {d.displayName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1.5 uppercase tracking-wide">
                Medium
              </label>
              <input
                type="text"
                placeholder="e.g. Oil on canvas"
                value={filters.medium ?? ''}
                onChange={e => update({ medium: e.target.value || undefined })}
                className="w-full text-sm rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 px-3 py-2 outline-none focus:border-stone-400 dark:focus:border-stone-500 placeholder:text-stone-400 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1.5 uppercase tracking-wide">
                Geography
              </label>
              <input
                type="text"
                placeholder="e.g. France|Italy"
                value={filters.geoLocation ?? ''}
                onChange={e => update({ geoLocation: e.target.value || undefined })}
                className="w-full text-sm rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 px-3 py-2 outline-none focus:border-stone-400 dark:focus:border-stone-500 placeholder:text-stone-400 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1.5 uppercase tracking-wide">
                Date range
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  placeholder="From"
                  value={filters.dateBegin ?? ''}
                  onChange={e => update({ dateBegin: e.target.value ? Number(e.target.value) : undefined })}
                  className="w-full text-sm rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 px-3 py-2 outline-none focus:border-stone-400 dark:focus:border-stone-500 placeholder:text-stone-400 transition-colors"
                />
                <span className="text-stone-400 shrink-0">–</span>
                <input
                  type="number"
                  placeholder="To"
                  value={filters.dateEnd ?? ''}
                  onChange={e => update({ dateEnd: e.target.value ? Number(e.target.value) : undefined })}
                  className="w-full text-sm rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 px-3 py-2 outline-none focus:border-stone-400 dark:focus:border-stone-500 placeholder:text-stone-400 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-3 uppercase tracking-wide">
                Options
              </label>
              <div className="space-y-2.5">
                {(
                  [
                    { key: 'isHighlight', label: 'Highlighted works' },
                    { key: 'isOnView', label: 'Currently on view' },
                    { key: 'hasImages', label: 'Has images' },
                  ] as const
                ).map(({ key, label }) => (
                  <label key={key} className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters[key] === true}
                      onChange={e => update({ [key]: e.target.checked ? true : undefined })}
                      className="w-4 h-4 accent-amber-600 rounded"
                    />
                    <span className="text-sm text-stone-700 dark:text-stone-300">{label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
