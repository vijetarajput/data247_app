'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Icon } from '@/components/ui'
import { createClient } from '@/lib/supabase/client'

export default function CompleteButton({
  noteId,
  initialDone,
}: {
  noteId: string
  initialDone: boolean
}) {
  const router = useRouter()
  const [done, setDone] = useState(initialDone)
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState(false)

  async function toggle() {
    setSaving(true)
    setFailed(false)
    const progress = createClient().from('note_progress')
    const { error } = done
      ? await progress.delete().eq('note_id', noteId)
      : await progress.upsert({ note_id: noteId })
    setSaving(false)
    if (error) {
      setFailed(true)
      return
    }
    setDone(!done)
    router.refresh()
  }

  return (
    <div>
      <button
        type="button"
        onClick={toggle}
        disabled={saving}
        aria-pressed={done}
        className={`inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors disabled:opacity-50 ${
          done
            ? 'bg-[#d8f3dc] text-[#004a31] hover:bg-[#c5ebcc]'
            : 'bg-[#0051d5] text-white hover:bg-[#00236f]'
        }`}
      >
        <Icon name={done ? 'check_circle' : 'task_alt'} className="text-[18px]" />
        {done ? 'Completed (undo)' : 'Mark as completed'}
      </button>
      {failed && (
        <p role="alert" className="text-xs text-[#ba1a1a] mt-1">
          Could not save. Please try again.
        </p>
      )}
    </div>
  )
}
