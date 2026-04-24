import type { Artwork, Department, SearchFilters, SearchResponse } from '../types'

const BASE = 'http://localhost:8000/api'

async function get<T>(path: string, params?: Record<string, string | number | boolean | undefined>): Promise<T> {
  const url = new URL(`${BASE}${path}`)
  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') {
        url.searchParams.set(k, String(v))
      }
    })
  }
  const res = await fetch(url.toString())
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }))
    throw new Error(err.detail ?? 'Request failed')
  }
  return res.json()
}

export const api = {
  getDepartments: (): Promise<{ departments: Department[] }> =>
    get('/departments'),

  getObject: (id: number): Promise<Artwork> =>
    get(`/objects/${id}`),

  search: (filters: SearchFilters, page: number, limit = 20): Promise<SearchResponse> =>
    get('/search', {
      q: filters.q || undefined,
      departmentId: filters.departmentId,
      isHighlight: filters.isHighlight,
      isOnView: filters.isOnView,
      hasImages: filters.hasImages,
      medium: filters.medium,
      geoLocation: filters.geoLocation,
      dateBegin: filters.dateBegin,
      dateEnd: filters.dateEnd,
      page,
      limit,
    }),

  getHighlights: (page: number, limit = 20, departmentId?: number): Promise<SearchResponse> =>
    get('/highlights', { page, limit, departmentId }),
}
