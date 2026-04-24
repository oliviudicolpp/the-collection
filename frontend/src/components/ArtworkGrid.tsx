import type { Artwork } from '../types'
import ArtworkCard from './ArtworkCard'

interface Props {
  artworks: Artwork[]
  loading?: boolean
}

function SkeletonCard() {
  return (
    <div className="bg-white dark:bg-stone-900 rounded-xl overflow-hidden border border-stone-100 dark:border-stone-800 shadow-sm animate-pulse">
      <div className="aspect-[4/3] bg-stone-200 dark:bg-stone-800" />
      <div className="p-4 space-y-2">
        <div className="h-3 w-1/3 bg-stone-200 dark:bg-stone-700 rounded" />
        <div className="h-4 w-4/5 bg-stone-200 dark:bg-stone-700 rounded" />
        <div className="h-3 w-2/3 bg-stone-200 dark:bg-stone-700 rounded" />
      </div>
    </div>
  )
}

export default function ArtworkGrid({ artworks, loading }: Props) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {Array.from({ length: 20 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  if (artworks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-stone-400 dark:text-stone-600">
        <p className="font-serif text-2xl mb-2">No artworks found</p>
        <p className="text-sm">Try adjusting your search or filters</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {artworks.map(artwork => (
        <ArtworkCard key={artwork.objectID} artwork={artwork} />
      ))}
    </div>
  )
}
