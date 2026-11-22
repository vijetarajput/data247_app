'use client'

import { useMemo, useState } from 'react'

/* ---------- Types & data ---------- */

type Course = 'data-analytics' | 'data-science' | 'both'
type Filter = 'all' | Course

type Learner = {
  initials: string
  name: string
  email: string
  course: Course
  experience: string
  joined: string
}

// Sample data for UI preview only.
const LEARNERS: Learner[] = [
  {
    initials: 'RS',
    name: 'Rahul Sharma',
    email: 'rahul@email.com',
    course: 'data-analytics',
    experience: 'Beginner',
    joined: '1 Oct 2026',
  },
  {
    initials: 'AP',
    name: 'Anjali Patel',
    email: 'anjali@email.com',
    course: 'data-science',
    experience: 'Intermediate',
    joined: '3 Oct 2026',
  },
  {
    initials: 'MK',
    name: 'Mohammed Khan',
    email: 'mk@email.com',
    course: 'data-analytics',
    experience: 'Beginner',
    joined: '5 Oct 2026',
  },
]

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'data-analytics', label: 'Data Analytics' },
  { value: 'data-science', label: 'Data Science' },
  { value: 'both', label: 'Both' },
]

const COURSE_BADGE: Record<Course, { label: string; className: string }> = {
  'data-analytics': {
    label: 'Data Analytics',
    className: 'bg-[#0051d5]/20 text-[#90a8ff]',
  },
  'data-science': {
    label: 'Data Science',
    className: 'bg-[#27c38a]/20 text-[#27c38a]',
  },
  both: {
    label: 'Both',
    className: 'bg-[#9c27b0]/20 text-[#ce93d8]',
  },
}

const COLUMNS = ['Learner', 'Course', 'Experience', 'Joined', 'Actions']

const ROW_GRID = 'grid grid-cols-5 gap-4 px-5'

/* ---------- Components ---------- */

function Icon({ name, className = '' }: { name: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`material-symbols-outlined ${className}`}>
      {name}
    </span>
  )
}

/* ---------- Page ---------- */

export default function AdminLearnersPage() {
  const [query, setQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState<Filter>('all')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return LEARNERS.filter((learner) => {
      const matchesFilter = activeFilter === 'all' || learner.course === activeFilter
      const matchesQuery =
        !q || learner.name.toLowerCase().includes(q) || learner.email.toLowerCase().includes(q)
      return matchesFilter && matchesQuery
    })
  }, [query, activeFilter])

  const stats = [
    { label: 'Total Learners', value: LEARNERS.length },
    {
      label: 'Data Analytics',
      value: LEARNERS.filter((l) => l.course === 'data-analytics').length,
    },
    {
      label: 'Data Science',
      value: LEARNERS.filter((l) => l.course === 'data-science').length,
    },
  ]

  return (
    <div className="p-6 md:p-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-white font-bold text-[28px]">Learners</h1>
          <p className="text-[#444651] text-sm mt-1">Manage all registered learners</p>
        </div>
        <button
          type="button"
          className="border border-[#283044] text-[#444651] text-xs font-medium px-4 py-2 rounded-lg hover:border-[#0051d5] hover:text-[#0051d5] transition-colors flex items-center gap-2 whitespace-nowrap"
        >
          <Icon name="download" className="text-[16px]" />
          Export CSV
        </button>
      </div>

      {/* Search and filters */}
      <div className="mb-6 flex flex-col md:flex-row gap-3">
        <div className="flex-1 relative">
          <Icon
            name="search"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#444651] text-[20px]"
          />
          <input
            type="search"
            aria-label="Search learners"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#1e2a3e] border border-[#283044] rounded-lg text-sm text-white focus:outline-none focus:border-[#0051d5] placeholder-[#444651]"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by course">
          {FILTERS.map((filter) => (
            <button
              key={filter.value}
              type="button"
              aria-pressed={activeFilter === filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`text-xs font-medium px-3 py-1.5 rounded-full cursor-pointer transition-all border ${
                activeFilter === filter.value
                  ? 'bg-[#0051d5] text-white border-[#0051d5]'
                  : 'bg-transparent border-[#283044] text-[#444651] hover:border-[#0051d5]/40 hover:text-[#90a8ff]'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-[#1e2a3e] rounded-xl p-4 border border-[#283044] text-center"
          >
            <p className="text-white font-bold text-2xl">{stat.value}</p>
            <p className="text-[#444651] text-xs mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-[#1e2a3e] rounded-xl border border-[#283044] overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[720px]">
            <div className={`${ROW_GRID} py-3 border-b border-[#283044] bg-[#131b2e]`}>
              {COLUMNS.map((column) => (
                <span
                  key={column}
                  className="text-[10px] font-semibold text-[#444651] uppercase tracking-wider"
                >
                  {column}
                </span>
              ))}
            </div>

            {filtered.length > 0 ? (
              filtered.map((learner) => {
                const badge = COURSE_BADGE[learner.course]
                return (
                  <div
                    key={learner.email}
                    className={`${ROW_GRID} py-4 border-b border-[#283044] last:border-b-0 hover:bg-[#131b2e]/50 transition-colors items-center`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 shrink-0 rounded-lg bg-[#dae2fd] text-[#00236f] font-bold text-xs flex items-center justify-center">
                        {learner.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white truncate">{learner.name}</p>
                        <p className="text-xs text-[#444651] truncate">{learner.email}</p>
                      </div>
                    </div>

                    <div>
                      <span
                        className={`text-xs font-medium px-2 py-0.5 rounded-full whitespace-nowrap ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                    </div>

                    <p className="text-xs text-[#444651]">{learner.experience}</p>
                    <p className="text-xs text-[#444651]">{learner.joined}</p>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        className="border border-[#283044] text-[#444651] text-xs px-3 py-1 rounded-lg hover:border-[#0051d5] hover:text-[#0051d5] transition-colors"
                      >
                        View
                      </button>
                    </div>
                  </div>
                )
              })
            ) : (
              <div className="py-16 text-center flex flex-col items-center">
                <Icon name="people" className="text-[#283044] text-[48px]" />
                <p className="text-[#444651] font-semibold text-base mt-3">No learners yet</p>
                <p className="text-xs text-[#444651] mt-1">
                  Learners will appear here once they sign up
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Pagination */}
      <div className="mt-4 flex items-center justify-between px-5 py-3">
        <p className="text-xs text-[#444651]">
          Showing {filtered.length} of {LEARNERS.length} learners
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            disabled
            className="border border-[#283044] text-[#444651] text-xs px-3 py-1.5 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Prev
          </button>
          <button
            type="button"
            disabled
            className="border border-[#283044] text-[#444651] text-xs px-3 py-1.5 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
