export type Language = 'hi' | 'en'

export type Module = {
  slug: string
  name: string
  tagline: string
  icon: string
  iconBg: string
  iconColor: string
}

/** Slugs match the `module` column in the notes, mcqs and video_lectures tables. */
export const MODULES: Module[] = [
  {
    slug: 'sql',
    name: 'SQL',
    tagline: 'Queries, JOINs, CTEs and window functions',
    icon: 'storage',
    iconBg: 'bg-[#dae2fd]',
    iconColor: 'text-[#00236f]',
  },
  {
    slug: 'python',
    name: 'Python',
    tagline: 'Basics, Pandas, NumPy and charts',
    icon: 'code',
    iconBg: 'bg-[#fff3e0]',
    iconColor: 'text-[#e65100]',
  },
  {
    slug: 'excel',
    name: 'Excel',
    tagline: 'Business case studies, solved in Excel',
    icon: 'table_chart',
    iconBg: 'bg-[#d8f3dc]',
    iconColor: 'text-[#004a31]',
  },
  {
    slug: 'power-bi',
    name: 'Power BI',
    tagline: 'Data models, DAX and dashboards',
    icon: 'bar_chart',
    iconBg: 'bg-[#fce4ec]',
    iconColor: 'text-[#c2185b]',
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
