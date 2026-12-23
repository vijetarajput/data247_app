export type Language = 'hi' | 'en'

export type ModuleSlug = 'sql' | 'python' | 'excel' | 'power-bi'

export type Module = {
  slug: ModuleSlug
  name: string
  tagline: string
  /** Cover colour, and a text colour that is readable on it. */
  cover: string
  coverText: string
}

/** Slugs match the `module` column in the notes, mcqs and video_lectures tables. */
export const MODULES: Module[] = [
  {
    slug: 'sql',
    name: 'SQL',
    tagline: 'Queries, JOINs, CTEs and window functions',
    cover: 'bg-sql',
    coverText: 'text-white',
  },
  {
    slug: 'python',
    name: 'Python',
    tagline: 'Basics, Pandas, NumPy and charts',
    cover: 'bg-python',
    coverText: 'text-white',
  },
  {
    slug: 'excel',
    name: 'Excel',
    tagline: 'Business case studies, solved in Excel',
    cover: 'bg-excel',
    coverText: 'text-white',
  },
  {
    slug: 'power-bi',
    name: 'Power BI',
    tagline: 'Data models, DAX and dashboards',
    cover: 'bg-powerbi',
    coverText: 'text-navy-deep',
  },
]

export const LANGUAGES: { value: Language; label: string }[] = [
  { value: 'hi', label: 'Hindi' },
  { value: 'en', label: 'English' },
]

/** Planned price per video module, in rupees. Free during launch. */
export const VIDEO_PRICE_INR = 399

export function getModule(slug: string): Module | undefined {
  return MODULES.find((m) => m.slug === slug)
}

export function parseLanguage(value: string | string[] | undefined): Language {
  return value === 'en' ? 'en' : 'hi'
}
