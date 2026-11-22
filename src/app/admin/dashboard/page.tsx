'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

/* ---------- Data (all zero until real data is wired up) ---------- */

const STATS = [
  {
    label: 'Total Learners',
    value: 0,
    subtext: 'Registered users',
    icon: 'people',
    iconBg: 'bg-[#0051d5]/20',
    iconColor: 'text-[#0051d5]',
  },
  {
    label: 'Active This Week',
    value: 0,
    subtext: 'Practiced this week',
    icon: 'trending_up',
    iconBg: 'bg-[#004a31]/20',
    iconColor: 'text-[#27c38a]',
  },
  {
    label: 'Total Bookings',
    value: 0,
    subtext: 'Tutor sessions',
    icon: 'event_note',
    iconBg: 'bg-[#e65100]/20',
    iconColor: 'text-[#e65100]',
  },
  {
    label: 'Content Items',
    value: 0,
    subtext: 'Notes + videos uploaded',
    icon: 'folder_open',
    iconBg: 'bg-[#6200ea]/20',
    iconColor: 'text-[#9c27b0]',
  },
]

const COURSES = [
  { name: 'Data Analytics', learners: 0, barColor: 'bg-[#0051d5]' },
  { name: 'Data Science', learners: 0, barColor: 'bg-[#27c38a]' },
]

const MODULES = [
  { name: 'SQL', attempts: 0 },
  { name: 'Excel', attempts: 0 },
  { name: 'Python', attempts: 0 },
  { name: 'Power BI', attempts: 0 },
  { name: 'Statistics', attempts: 0 },
  { name: 'AI for Analysts', attempts: 0 },
]

const SIGNUP_COLUMNS = ['Name', 'Email', 'Course', 'Joined']

const CARD = 'bg-[#1e2a3e] rounded-xl p-5 border border-[#283044]'

// Static class lookup (10% steps) so bar widths stay Tailwind classes, not inline styles.
const WIDTHS = [
  'w-0',
  'w-[10%]',
  'w-[20%]',
  'w-[30%]',
  'w-[40%]',
  'w-[50%]',
  'w-[60%]',
  'w-[70%]',
  'w-[80%]',
  'w-[90%]',
  'w-full',
]

function widthClass(value: number, max: number) {
  if (max <= 0) return WIDTHS[0]
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  return WIDTHS[Math.round(pct / 10)]
}

/* ---------- Components ---------- */

function Icon({ name, className = '' }: { name: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`material-symbols-outlined ${className}`}>
      {name}
    </span>
  )
}

function formatToday() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).formatToParts(new Date())
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
  return `${get('weekday')}, ${get('day')} ${get('month')} ${get('year')}`
}

function SectionHeader({ title, href }: { title: string; href: string }) {
  return (
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-white font-semibold text-base">{title}</h2>
      <Link href={href} className="text-[#0051d5] text-xs hover:underline cursor-pointer">
        View All →
      </Link>
    </div>
  )
}

/* ---------- Page ---------- */

export default function AdminDashboardPage() {
  const [today, setToday] = useState('')

  // Set after mount so server and client don't disagree about the date/timezone.
  useEffect(() => {
    setToday(formatToday())
  }, [])

  const totalEnrolled = COURSES.reduce((sum, c) => sum + c.learners, 0)
  const maxAttempts = Math.max(...MODULES.map((m) => m.attempts))

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-white font-bold text-[28px]">Admin Dashboard</h1>
          <p className="text-[#444651] text-sm mt-1">Welcome back, Admin</p>
        </div>
        <p className="text-[#444651] text-sm">{today}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {STATS.map((stat) => (
          <div key={stat.label} className={CARD}>
            <div className="flex justify-between items-start">
              <p className="text-[#444651] text-xs font-medium">{stat.label}</p>
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center ${stat.iconBg}`}
              >
                <Icon name={stat.icon} className={`${stat.iconColor} text-[18px]`} />
              </div>
            </div>
            <p className="text-white font-bold text-[32px] mt-2">{stat.value}</p>
            <p className="text-[#444651] text-xs mt-0.5">{stat.subtext}</p>
          </div>
        ))}
      </div>

      {/* Course activity + engaged modules */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <section className={CARD}>
          <h2 className="text-white font-semibold text-base mb-4">Course Activity</h2>
          <div className="space-y-4">
            {COURSES.map((course) => (
              <div key={course.name}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-white">{course.name}</span>
                  <span className="text-xs text-[#444651]">{course.learners} learners</span>
                </div>
                <div className="w-full h-2 bg-[#131b2e] rounded-full">
                  <div
                    className={`h-full rounded-full ${course.barColor} ${widthClass(
                      course.learners,
                      totalEnrolled
                    )}`}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#444651] mt-4">{totalEnrolled} total enrolled learners</p>
        </section>

        <section className={CARD}>
          <h2 className="text-white font-semibold text-base mb-4">Most Engaged Modules</h2>
          <div className="space-y-3">
            {MODULES.map((module, i) => (
              <div key={module.name} className="flex items-center gap-3">
                <span className="text-xs font-bold text-[#444651] w-4">{i + 1}</span>
                <span className="text-sm text-white flex-1">{module.name}</span>
                <div className="flex-1 h-1.5 bg-[#131b2e] rounded-full">
                  <div
                    className={`h-full bg-[#0051d5] rounded-full ${widthClass(
                      module.attempts,
                      maxAttempts
                    )}`}
                  />
                </div>
                <span className="text-xs text-[#444651] whitespace-nowrap">
                  {module.attempts} attempts
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Tutor bookings */}
      <section className={`${CARD} mb-6`}>
        <SectionHeader title="Tutor Bookings" href="/admin/tutor-bookings" />
        <div className="text-center py-6">
          <Icon name="event_note" className="text-[#283044] text-[36px]" />
          <p className="text-[#444651] text-sm mt-2">No bookings yet</p>
        </div>
      </section>

      {/* Recent signups */}
      <section className={CARD}>
        <SectionHeader title="Recent Signups" href="/admin/learners" />
        <div className="grid grid-cols-4 gap-4 pb-2 border-b border-[#283044]">
          {SIGNUP_COLUMNS.map((column) => (
            <span
              key={column}
              className="text-[10px] font-semibold text-[#444651] uppercase tracking-wider"
            >
              {column}
            </span>
          ))}
        </div>
        <div className="text-center py-6">
          <Icon name="person_add" className="text-[#283044] text-[36px]" />
          <p className="text-[#444651] text-sm mt-2">No learners yet</p>
        </div>
      </section>
    </div>
  )
}
