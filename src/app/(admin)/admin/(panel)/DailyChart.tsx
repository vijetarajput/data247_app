'use client'

import { useState } from 'react'

type Day = { day: string; active: number }

const weekday = new Intl.DateTimeFormat('en-IN', { timeZone: 'UTC', weekday: 'short' })

/** "2026-12-24" -> "24 Dec". The value is already a calendar day, so it is read as UTC. */
export function formatDay(day: string, withYear = false): string {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'short',
    year: withYear ? 'numeric' : undefined,
  }).format(new Date(day))
}

/** Whole-number steps of 1, 2 or 5 times a power of ten, with at most five of them. */
function axisTicks(max: number): number[] {
  let step = 1
  for (let i = 0; step * 5 < max; i++) step *= i % 3 === 1 ? 2.5 : 2
  const count = Math.max(2, Math.ceil(max / step))
  return Array.from({ length: count + 1 }, (_, i) => i * step)
}

/** One bar for each day, with the number on hover or tap and the same data as a table. */
export default function DailyChart({ days, startedOn }: { days: Day[]; startedOn: string }) {
  const [picked, setPicked] = useState<string | null>(null)
  const ticks = axisTicks(Math.max(...days.map((d) => d.active)))
  const top = ticks[ticks.length - 1]
  const labelEvery = days.length > 7 ? 7 : 1

  function text(day: Day): string {
    if (day.day < startedOn) return 'Not counted yet'
    return `${day.active} active ${day.active === 1 ? 'user' : 'users'}`
  }

  return (
    <>
      <div aria-hidden="true" className="mt-8 flex gap-3">
        <div className="relative h-52 w-6 text-[13px] text-muted tabular-nums">
          {ticks.map((t) => (
            <span
              key={t}
              className="absolute right-0 translate-y-1/2 leading-none"
              style={{ bottom: `${(t / top) * 100}%` }}
            >
              {t}
            </span>
          ))}
        </div>
        <div className="flex-1 min-w-0">
          <div className="relative h-52" onPointerLeave={() => setPicked(null)}>
            {ticks.map((t) => (
              <span
                key={t}
                className={`absolute inset-x-0 border-t ${t === 0 ? 'border-line-strong' : 'border-line'}`}
                style={{ bottom: `${(t / top) * 100}%` }}
              />
            ))}
            <div className="absolute inset-0 flex">
              {days.map((d, i) => (
                <div
                  key={d.day}
                  className={`relative flex-1 flex items-end justify-center px-px ${
                    picked === d.day ? 'bg-azure-soft/70' : ''
                  }`}
                  onPointerEnter={() => setPicked(d.day)}
                  onClick={() => setPicked(d.day)}
                >
                  {d.active > 0 && (
                    <span
                      className="block w-full max-w-6 rounded-t bg-azure"
                      style={{ height: `${(d.active / top) * 100}%` }}
                    />
                  )}
                  {picked === d.day && (
                    <span
                      className={`absolute bottom-full mb-1 z-10 rounded-lg bg-navy px-3 py-1.5 text-[13px] text-white whitespace-nowrap pointer-events-none ${
                        i < days.length / 3
                          ? 'left-0'
                          : i > (days.length * 2) / 3
                            ? 'right-0'
                            : 'left-1/2 -translate-x-1/2'
                      }`}
                    >
                      <span className="font-semibold">{text(d)}</span>, {formatDay(d.day)}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="flex mt-2 h-9 text-[13px] text-muted">
            {days.map((d, i) => (
              <span key={d.day} className="relative flex-1">
                {(days.length - 1 - i) % labelEvery === 0 && (
                  <span className="absolute left-1/2 -translate-x-1/2 text-center leading-tight whitespace-nowrap">
                    {days.length > 7 ? (
                      formatDay(d.day)
                    ) : (
                      <>
                        {weekday.format(new Date(d.day))}
                        <br />
                        {Number(d.day.slice(-2))}
                      </>
                    )}
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>

      <details className="mt-4">
        <summary className="inline-flex items-center min-h-10 text-sm font-semibold text-azure cursor-pointer">
          Show as a table
        </summary>
        <table className="mt-2 w-full max-w-sm text-[15px] tabular-nums">
          <thead>
            <tr className="border-b border-line text-left text-muted">
              <th scope="col" className="py-2 font-medium">
                Day
              </th>
              <th scope="col" className="py-2 font-medium text-right">
                Active users
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {[...days].reverse().map((d) => (
              <tr key={d.day}>
                <td className="py-1.5">{formatDay(d.day)}</td>
                <td className="py-1.5 text-right">
                  {d.day < startedOn ? 'Not counted yet' : d.active}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </>
  )
}
