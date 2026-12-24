'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { getModule } from '@/lib/modules'
import { createClient } from '@/lib/supabase/client'
import { dayKey } from '@/lib/week'

/** First part of the address -> `section` in the activity table. */
const SECTIONS: Record<string, string> = {
  dashboard: 'home',
  notes: 'notes',
  mcq: 'mcqs',
  videos: 'videos',
  interview: 'interview',
}

/** Notes which part of the app was opened today, once a day for each part. */
export default function RecordActivity() {
  const pathname = usePathname()
  const recorded = useRef(new Set<string>())

  useEffect(() => {
    const [first, second = ''] = pathname.split('/').filter(Boolean)
    const section = SECTIONS[first]
    if (!section) return
    const slug = getModule(second)?.slug ?? ''
    const key = [dayKey(new Date()), section, slug].join('|')
    if (recorded.current.has(key)) return
    recorded.current.add(key)

    // The learner is not told if this fails. It is tried again on the next visit.
    createClient()
      .rpc('record_activity', { p_section: section, p_module: slug })
      .then(({ error }) => {
        if (error) recorded.current.delete(key)
      })
  }, [pathname])

  return null
}
