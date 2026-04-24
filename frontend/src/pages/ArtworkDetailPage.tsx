import { useQuery } from '@tanstack/react-query'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ExternalLink, ImageOff } from 'lucide-react'
import { useState } from 'react'
import { api } from '../api/client'

export default function ArtworkDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [imgError, setImgError] = useState(false)
  const [activeImage, setActiveImage] = useState(0)

  const { data: artwork, isLoading, error } = useQuery({
    queryKey: ['artwork', id],
    queryFn: () => api.getObject(Number(id)),
    enabled: !!id,
  })

  if (isLoading) {
    return (
      <div className="min-h-screen bg-stone-50 dark:bg-stone-950 flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-stone-300 border-t-stone-700 dark:border-stone-700 dark:border-t-stone-300 rounded-full animate-spin" />
      </div>
    )
  }

  if (error || !artwork) {
    return (
      <div className="min-h-screen bg-stone-50 dark:bg-stone-950 flex flex-col items-center justify-center gap-4">
        <p className="font-serif text-2xl text-stone-600 dark:text-stone-400">Artwork not found</p>
        <button onClick={() => navigate(-1)} className="text-sm text-amber-700 dark:text-amber-500 underline">
          Go back
        </button>
      </div>
    )
  }

  const images = [
    artwork.primaryImage,
    ...(artwork.additionalImages ?? []),
  ].filter(Boolean)

  const currentImage = images[activeImage] || ''
  const showImage = currentImage && !imgError

  const details: { label: string; value: string | undefined }[] = [
    { label: 'Artist', value: artwork.artistDisplayName || 'Unknown' },
    { label: 'Artist bio', value: artwork.artistDisplayBio || undefined },
    { label: 'Nationality', value: artwork.artistNationality || undefined },
    { label: 'Date', value: artwork.objectDate || undefined },
    { label: 'Medium', value: artwork.medium || undefined },
    { label: 'Dimensions', value: artwork.dimensions || undefined },
    { label: 'Department', value: artwork.department || undefined },
    { label: 'Classification', value: artwork.classification || undefined },
    { label: 'Culture', value: artwork.culture || undefined },
    { label: 'Period', value: artwork.period || undefined },
    { label: 'Dynasty', value: artwork.dynasty || undefined },
    { label: 'Country', value: artwork.country || undefined },
    { label: 'City', value: artwork.city || undefined },
    { label: 'Gallery', value: artwork.GalleryNumber ? `Gallery ${artwork.GalleryNumber}` : undefined },
    { label: 'Accession no.', value: artwork.accessionNumber || undefined },
    { label: 'Credit line', value: artwork.creditLine || undefined },
  ]

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 mb-8 transition-colors"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-3">
            <div className="bg-stone-100 dark:bg-stone-900 rounded-2xl overflow-hidden flex items-center justify-center min-h-[400px] max-h-[600px]">
              {showImage ? (
                <img
                  src={currentImage}
                  alt={artwork.title}
                  onError={() => setImgError(true)}
                  className="max-w-full max-h-[600px] object-contain"
                />
              ) : (
                <div className="flex flex-col items-center gap-3 text-stone-400 dark:text-stone-600 py-16">
                  <ImageOff size={48} />
                  <p className="text-sm">No image available</p>
                </div>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => { setActiveImage(i); setImgError(false) }}
                    className={`shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                      i === activeImage
                        ? 'border-amber-600'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div>
              {artwork.department && (
                <p className="text-xs font-semibold tracking-widest uppercase text-amber-700 dark:text-amber-500 mb-2">
                  {artwork.department}
                </p>
              )}
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 dark:text-stone-100 leading-tight mb-1">
                {artwork.title || 'Untitled'}
              </h1>
              {artwork.isHighlight && (
                <span className="inline-block mt-2 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
                  Museum Highlight
                </span>
              )}
            </div>

            {artwork.description && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-stone-400 dark:text-stone-500 mb-2">
                  Description
                </p>
                <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  {artwork.description}
                </p>
              </div>
            )}

            <div className="divide-y divide-stone-100 dark:divide-stone-800">
              {details.map(({ label, value }) =>
                value ? (
                  <div key={label} className="py-3 grid grid-cols-5 gap-3">
                    <dt className="col-span-2 text-xs font-semibold uppercase tracking-wide text-stone-400 dark:text-stone-500 pt-0.5">
                      {label}
                    </dt>
                    <dd className="col-span-3 text-sm text-stone-700 dark:text-stone-300">{value}</dd>
                  </div>
                ) : null
              )}
            </div>

            {artwork.tags && artwork.tags.length > 0 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-stone-400 dark:text-stone-500 mb-2">Tags</p>
                <div className="flex flex-wrap gap-2">
                  {artwork.tags.map(tag => (
                    <span
                      key={tag.term}
                      className="text-xs px-3 py-1 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400"
                    >
                      {tag.term}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {artwork.objectURL && (
              <a
                href={artwork.objectURL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-amber-700 dark:text-amber-500 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
              >
                View on metmuseum.org
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
