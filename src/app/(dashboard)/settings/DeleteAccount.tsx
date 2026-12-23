'use client'

import { useState } from 'react'
import { BTN_DANGER, BTN_QUIET, CARD } from '@/components/ui'
import { createClient } from '@/lib/supabase/client'

export default function DeleteAccount() {
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)

  async function handleDelete() {
    setBusy(true)
    setFailed(false)
    const supabase = createClient()
    const { error } = await supabase.rpc('delete_my_account')
    if (error) {
      setBusy(false)
      setFailed(true)
      return
    }
    // The account is gone, so only this browser's session is left to clear.
    await supabase.auth.signOut({ scope: 'local' })
    window.location.replace('/')
  }

  return (
    <section className={`${CARD} p-6 mt-5`}>
      <h2 className="font-bold text-xl text-navy">Delete account</h2>
      <p className="text-muted mt-1">
        This deletes your profile, completed notes and MCQ answers. It cannot be undone.
      </p>
      {open ? (
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" onClick={handleDelete} disabled={busy} className={BTN_DANGER}>
            {busy ? 'Deleting…' : 'Yes, delete my account'}
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            disabled={busy}
            className={BTN_QUIET}
          >
            Keep my account
          </button>
        </div>
      ) : (
        <button type="button" onClick={() => setOpen(true)} className={`${BTN_QUIET} mt-4`}>
          Delete account
        </button>
      )}
      {failed && (
        <p role="alert" className="text-bad text-sm mt-3">
          We could not delete your account. Please try again, or write to data247official@gmail.com.
        </p>
      )}
    </section>
  )
}
