'use client'

import { useState, type ReactNode } from 'react'
import { CARD } from '@/components/ui'
import { MODULES } from '@/lib/modules'
import { FitScreen, ScrollBox } from './_parts'
import DailyChart, { formatDay } from './DailyChart'

/** What the admin_dashboard database function returns. Pairs are [last 7 days, last 30 days]. */
export type Usage = {
  started_on: string | null
  users: number
  new_7: number
  new_30: number
  active_7: number
  active_30: number
  /** The last 30 days, oldest first. */
  days: { day: string; active: number }[]
  sections: Record<string, [number, number]>
  modules: Record<string, [number, number]>
}

const SECTIONS = [
  { key: 'notes', name: 'Notes' },
  { key: 'mcqs', name: 'MCQs' },
  { key: 'videos', name: 'Videos' },
]
const RANGES = [7, 30] as const

function Tile({ label, value, note }: { label: string; value: number; note: string }) {
  return (
    <div className={`${CARD} p-4 sm:p-5`}>
      <dt className="text-sm font-medium text-muted">{label}</dt>
      <dd>
        <span className="block font-bold text-[30px] leading-tight text-navy mt-1">
          {value.toLocaleString('en-IN')}
        </span>
        <span className="block text-[13px] text-muted mt-0.5">{note}</span>
      </dd>
    </div>
  )
}

function RankedBars({ title, rows }: { title: string; rows: { name: string; value: number }[] }) {
  const sorted = [...rows].sort((a, b) => b.value - a.value)
  const max = Math.max(1, ...rows.map((r) => r.value))
  return (
    <section className={`${CARD} p-5`}>
      <h2 className="font-semibold text-lg text-navy">{title}</h2>
      <p className="text-sm text-muted mt-0.5">Visits. One learner counts once a day.</p>
      <ul className="mt-3 space-y-2">
        {sorted.map((row) => (
          <li key={row.name} className="grid grid-cols-[84px_1fr_40px] items-center gap-3">
            <span className="text-[15px] font-medium">{row.name}</span>
            <span aria-hidden="true" className="h-4">
              {row.value > 0 && (
                <span
                  className="block h-full min-w-1 rounded-r bg-azure"
                  style={{ width: `${(row.value / max) * 100}%` }}
                />
              )}
            </span>
            <span className="text-right text-[15px] font-semibold tabular-nums">{row.value}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function UsageDashboard({ usage, children }: { usage: Usage; children: ReactNode }) {
  const [range, setRange] = useState<(typeof RANGES)[number]>(7)
  const index = RANGES.indexOf(range)
  const period = `Last ${range} days`
  const days = usage.days.slice(-range)

  // Interview prep is listed once learners have it.
  const sections = usage.sections.interview
    ? [...SECTIONS, { key: 'interview', name: 'Interview' }]
    : SECTIONS

  const controls = (
    <div role="group" aria-label="Period" className="flex gap-2">
      {RANGES.map((r) => (
        <button
          key={r}
          type="button"
          aria-pressed={range === r}
          onClick={() => setRange(r)}
          className={`min-h-11 px-4 rounded-lg border text-[15px] font-semibold transition-colors ${
            range === r
              ? 'bg-azure border-azure text-white'
              : 'bg-white border-line-strong text-ink hover:bg-ground'
          }`}
        >
          Last {r} days
        </button>
      ))}
    </div>
  )

  return (
    <FitScreen title="Dashboard" controls={controls}>
      <ScrollBox label="Dashboard numbers" className="pr-3 sm:pr-4">
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <Tile label="Total users" value={usage.users} note="All accounts, without admins" />
          <Tile label="New users" value={range === 7 ? usage.new_7 : usage.new_30} note={period} />
          <Tile
            label="Active users"
            value={range === 7 ? usage.active_7 : usage.active_30}
            note={period}
          />
          <Tile label="Active today" value={days[days.length - 1].active} note="Since midnight" />
        </dl>

        <div className="grid lg:grid-cols-3 gap-4 mt-4">
          <section className={`${CARD} p-5 lg:col-span-2`}>
            <h2 className="font-semibold text-lg text-navy">Active users each day</h2>
            <p className="text-sm text-muted mt-0.5">
              {usage.started_on
                ? `Learners who opened the app while logged in. Counted since ${formatDay(usage.started_on, true)}.`
                : 'Learners who opened the app while logged in.'}
            </p>
            {usage.started_on ? (
              <DailyChart days={days} startedOn={usage.started_on} />
            ) : (
              <p className="text-muted text-center py-16">
                No activity recorded yet. This chart fills up as learners open the app.
              </p>
            )}
          </section>

          <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <RankedBars
              title="Most used modules"
              rows={MODULES.map((m) => ({
                name: m.name,
                value: usage.modules[m.slug]?.[index] ?? 0,
              }))}
            />
            <RankedBars
              title="Most used sections"
              rows={sections.map((s) => ({
                name: s.name,
                value: usage.sections[s.key]?.[index] ?? 0,
              }))}
            />
          </div>
        </div>
        {children}
      </ScrollBox>
    </FitScreen>
  )
}
