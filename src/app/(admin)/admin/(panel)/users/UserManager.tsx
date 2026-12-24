'use client'

import { useState } from 'react'
import { BTN_DANGER, BTN_QUIET, CARD, EmptyState } from '@/components/ui'
import { createClient } from '@/lib/supabase/client'
import { FIELD, FitScreen, SaveMessage, ScrollBox, SmallButton, useSave } from '../_parts'

export type UserItem = {
  id: string
  name: string
  email: string
  email_confirmed: boolean
  is_admin: boolean
  joined_at: string
  last_sign_in_at: string | null
  notes_completed: number
  mcqs_answered: number
}

/** Rows drawn at a time, so that a long list stays quick. */
const STEP = 50

const dateFormat = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

/** The question may open below the visible part of the list. */
function scrollIntoView(element: HTMLElement | null) {
  element?.scrollIntoView({ block: 'nearest' })
}

function Fact({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <dt className="text-[13px] text-muted">{label}</dt>
      <dd className="text-[15px] font-medium tabular-nums">{value}</dd>
    </div>
  )
}

export default function UserManager({ users }: { users: UserItem[] }) {
  const { busy, message, save } = useSave()
  const [search, setSearch] = useState('')
  const [shown, setShown] = useState(STEP)
  const [confirming, setConfirming] = useState<string | null>(null)

  const query = search.trim().toLowerCase()
  const matches = users.filter(
    (u) => u.name.toLowerCase().includes(query) || u.email.toLowerCase().includes(query)
  )

  async function remove(user: UserItem) {
    await save(async () => {
      const { error } = await createClient().rpc('admin_delete_user', { p_user_id: user.id })
      if (error) throw new Error(error.message)
      return `${user.email || user.name} was deleted.`
    })
    setConfirming(null)
  }

  const controls = (
    <div className="w-full sm:w-auto flex flex-wrap items-center gap-x-4 gap-y-2">
      <p role="status" className="order-last sm:order-first text-sm text-muted">
        {query ? `${matches.length} of ${users.length} users` : `${users.length} users`}, newest
        first
      </p>
      <input
        type="search"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value)
          setShown(STEP)
        }}
        placeholder="Search by name or email"
        aria-label="Search users by name or email"
        className={`${FIELD} sm:w-80`}
      />
    </div>
  )

  return (
    <FitScreen title="Users" controls={controls}>
      <SaveMessage message={message} />
      {matches.length === 0 ? (
        <EmptyState icon="help_outline" title="No user found">
          Check the spelling, or search by email instead.
        </EmptyState>
      ) : (
        <ScrollBox label="Users" className={CARD}>
          <ul className="divide-y divide-line">
            {matches.slice(0, shown).map((user) => (
              <li key={user.id} className="p-4 sm:px-6">
                <div className="lg:flex items-center gap-6">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-navy break-words">
                      {user.name || 'No name'}
                      {user.is_admin && (
                        <span className="ml-2 rounded-md bg-azure-soft px-2 py-0.5 text-[13px] text-azure">
                          Admin
                        </span>
                      )}
                    </p>
                    <p className="text-sm text-muted break-all">{user.email}</p>
                    {!user.email_confirmed && (
                      <p className="text-sm text-muted">Email not confirmed yet</p>
                    )}
                  </div>
                  <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-2 mt-3 lg:mt-0 lg:w-[480px]">
                    <Fact label="Joined" value={dateFormat.format(new Date(user.joined_at))} />
                    <Fact
                      label="Last login"
                      value={
                        user.last_sign_in_at
                          ? dateFormat.format(new Date(user.last_sign_in_at))
                          : 'Never'
                      }
                    />
                    <Fact label="Notes done" value={user.notes_completed} />
                    <Fact label="MCQs answered" value={user.mcqs_answered} />
                  </dl>
                  <div className="lg:w-20 mt-2 lg:mt-0 -ml-3 lg:ml-0">
                    {!user.is_admin && confirming !== user.id && (
                      <SmallButton onClick={() => setConfirming(user.id)} disabled={busy} danger>
                        Delete
                      </SmallButton>
                    )}
                  </div>
                </div>
                {confirming === user.id && (
                  <div
                    ref={scrollIntoView}
                    role="alert"
                    className="mt-4 scroll-my-4 rounded-lg border border-bad bg-bad-soft p-4"
                  >
                    <p className="font-semibold text-bad break-words">
                      Delete {user.name || 'this user'} ({user.email})?
                    </p>
                    <p className="text-sm mt-1">
                      This deletes the account, completed notes and MCQ answers. It cannot be
                      undone.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => remove(user)}
                        disabled={busy}
                        className={BTN_DANGER}
                      >
                        {busy ? 'Deleting…' : 'Yes, delete user'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirming(null)}
                        disabled={busy}
                        className={BTN_QUIET}
                      >
                        Keep user
                      </button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
          {matches.length > shown && (
            <div className="p-4 border-t border-line">
              <button type="button" onClick={() => setShown(shown + STEP)} className={BTN_QUIET}>
                Show more
              </button>
            </div>
          )}
        </ScrollBox>
      )}
    </FitScreen>
  )
}
