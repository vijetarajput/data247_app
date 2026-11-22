'use client'

/**
 * DEMO progress tracking — stored in this browser's localStorage only, and
 * scoped to the signed-in Supabase user ID so students sharing a browser do
 * not share progress. Not synced to Supabase. Replace with a database-backed
 * implementation (keeping the same hook API) when the production schema is
 * approved.
 */

import { useCallback, useMemo, useSyncExternalStore } from 'react'
import { useCurrentUser } from '@/lib/auth/use-current-user'

const KEY_PREFIX = 'data247:demo-progress:v2:'
const EVENT = 'data247:demo-progress-changed'

type ProgressMap = Record<string, string[]> // subject slug -> completed lesson slugs

function readRaw(key: string): string {
  try {
    return window.localStorage.getItem(key) ?? ''
  } catch {
    return ''
  }
}

function parse(raw: string): ProgressMap {
  if (!raw) return {}
  try {
    const value = JSON.parse(raw)
    return value && typeof value === 'object' ? (value as ProgressMap) : {}
  } catch {
    return {}
  }
}

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback)
  window.addEventListener(EVENT, callback)
  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener(EVENT, callback)
  }
}

/**
 * `ready` is false until the signed-in user is known and storage has been read,
 * so pages can avoid showing a wrong "not completed" state.
 */
export function useDemoProgress() {
  const current = useCurrentUser()
  const key = current.status === 'signed-in' ? KEY_PREFIX + current.user.id : null

  const getSnapshot = useCallback(() => (key ? readRaw(key) : ''), [key])
  const raw = useSyncExternalStore(subscribe, getSnapshot, () => null)

  const ready = current.status !== 'loading' && raw !== null
  const map = useMemo(() => parse(raw ?? ''), [raw])

  const completedFor = useCallback((subject: string): string[] => map[subject] ?? [], [map])

  const setCompleted = useCallback(
    (subject: string, lesson: string, done: boolean) => {
      if (!key) return
      const current = parse(readRaw(key))
      const set = new Set(current[subject] ?? [])
      if (done) set.add(lesson)
      else set.delete(lesson)
      try {
        window.localStorage.setItem(key, JSON.stringify({ ...current, [subject]: [...set] }))
      } catch {
        // Storage unavailable (private mode etc.) — progress just won't persist.
      }
      window.dispatchEvent(new Event(EVENT))
    },
    [key]
  )

  return { ready, completedFor, setCompleted }
}
