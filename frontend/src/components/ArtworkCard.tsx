import { Link } from 'react-router-dom'
import type { Artwork } from '../types'
import { ImageOff } from 'lucide-react'
import { useState } from 'react'

interface Props {
  artwork: Artwork
}

export default function ArtworkCard({ artwork }: Props) {
  const [imgFailed, setImgFailed] = useState(false)
  const src = artwork.primaryImageSmall || artwork.primaryImage
  const hasImage = !!src && !imgFailed

  return (
    <Link
      to={`/artwork/${artwork.objectID}`}
      className="artwork-card group block bg-white dark:bg-stone-900 rounded-xl overflow-hidden border border-stone-100 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-600 shadow-sm hover:shadow-md transition-all duration-300"
    >
      <div className="relative overflow-hidden bg-stone-100 dark:bg-stone-800 aspect-[4/3]">
        {hasImage ? (
          <img
            src={src}
            alt={artwork.title}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="artwork-image w-full h-full object-contain"
          />
        ) : (
          <div className="flex flex-col items-center justify-center w-full h-full text-stone-400 dark:text-stone-600 gap-2">
            <ImageOff size={32} />
            <span className="text-xs">No image available</span>
          </div>
        )}
        {artwork.isHighlight && (
          <span className="absolute top-2 right-2 bg-amber-600 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wide">
            Highlight
          </span>
        )}
      </div>

      <div className="p-4">
        <p className="text-[11px] font-medium text-amber-700 dark:text-amber-500 uppercase tracking-wider mb-1 truncate">
          {artwork.department || artwork.objectName || ' '}
        </p>
        <h3 className="font-serif text-base font-semibold text-stone-900 dark:text-stone-100 leading-snug line-clamp-2 mb-1">
          {artwork.title || 'Untitled'}
        </h3>
        <p className="text-sm text-stone-500 dark:text-stone-400 truncate">
          {artwork.artistDisplayName || 'Unknown artist'}
          {artwork.objectDate ? ` · ${artwork.objectDate}` : ''}
        </p>
      </div>
    </Link>
  )
}
