'use client'

/**
 * Read-only view of the signed-in Supabase user for display and for scoping
 * demo data. It never signs in, signs out or changes the session.
 */

import { useEffect, useSyncExternalStore } from 'react'
import type { User } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/client'

export type CurrentUser = { id: string; name: string | null; email: string | null }

export type CurrentUserState =
  | { status: 'loading' }
  | { status: 'signed-out' }
  | { status: 'signed-in'; user: CurrentUser }

const LOADING: CurrentUserState = { status: 'loading' }
const SIGNED_OUT: CurrentUserState = { status: 'signed-out' }

let state: CurrentUserState = LOADING
let started = false
const listeners = new Set<() => void>()

function toState(user: User | null | undefined): CurrentUserState {
  if (!user) return SIGNED_OUT
  const meta = user.user_metadata ?? {}
  const name = String(meta.full_name || meta.name || '').trim() || null
  return { status: 'signed-in', user: { id: user.id, name, email: user.email ?? null } }
}

function update(next: CurrentUserState) {
  const same =
    state.status === next.status &&
    (state.status !== 'signed-in' ||
      (next.status === 'signed-in' &&
        state.user.id === next.user.id &&
        state.user.name === next.user.name))
  if (same) return
  state = next
  listeners.forEach((l) => l())
}

function start() {
  if (started) return
  started = true
  const supabase = createClient()
  supabase.auth
    .getUser()
    .then(({ data }) => update(toState(data.user)))
    .catch(() => update(SIGNED_OUT))
  supabase.auth.onAuthStateChange((_event, session) => update(toState(session?.user)))
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useCurrentUser(): CurrentUserState {
  useEffect(start, [])
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => LOADING
  )
}

/** "Priya Sharma" -> "Priya". Returns null when no name is known. */
export function firstName(name: string | null | undefined): string | null {
  const first = name?.trim().split(/\s+/)[0]
  return first || null
}
