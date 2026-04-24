export interface Department {
  departmentId: number
  displayName: string
}

export interface ArtworkTag {
  term: string
  AAT_URL: string
  Wikidata_URL: string
}

export interface Artwork {
  objectID: number
  isHighlight: boolean
  accessionNumber: string
  accessionYear: string
  isPublicDomain: boolean
  primaryImage: string
  primaryImageSmall: string
  additionalImages: string[]
  department: string
  objectName: string
  title: string
  culture: string
  period: string
  dynasty: string
  artistRole: string
  artistDisplayName: string
  artistDisplayBio: string
  artistNationality: string
  artistBeginDate: string
  artistEndDate: string
  artistGender: string
  objectDate: string
  objectBeginDate: number
  objectEndDate: number
  medium: string
  dimensions: string
  creditLine: string
  city: string
  country: string
  region: string
  classification: string
  objectURL: string
  tags: ArtworkTag[] | null
  GalleryNumber: string
  isOnView: boolean
  description?: string
}

export interface SearchResponse {
  total: number
  page: number
  limit: number
  totalPages: number
  artworks: Artwork[]
}

export interface SearchFilters {
  q: string
  departmentId?: number
  isHighlight?: boolean
  isOnView?: boolean
  hasImages?: boolean
  medium?: string
  geoLocation?: string
  dateBegin?: number
  dateEnd?: number
}
