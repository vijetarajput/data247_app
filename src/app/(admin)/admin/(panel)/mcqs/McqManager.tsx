'use client'

import { useState, type FormEvent } from 'react'
import { BTN_PRIMARY, CARD, TEXT_LINK } from '@/components/ui'
import { MCQ_COLUMNS, readMcqFile, SAMPLE_CSV, type McqFile } from '@/lib/mcq-file'
import { getModule, MODULES } from '@/lib/modules'
import { createClient } from '@/lib/supabase/client'
import {
  Field,
  FIELD,
  FitScreen,
  Item,
  ItemList,
  ModuleSelect,
  SaveMessage,
  ScrollBox,
  SmallButton,
  useSave,
} from '../_parts'

export type McqItem = {
  id: string
  module: string
  topic: string
  difficulty: string
  question: string
  correct_answer: string
  is_published: boolean
}

const BATCH = 200
const PROBLEMS_SHOWN = 10

export default function McqManager({ items }: { items: McqItem[] }) {
  const { busy, message, save } = useSave()
  const [file, setFile] = useState<McqFile | null>(null)

  async function handleFile(picked: File | undefined) {
    setFile(null)
    if (!picked) return
    try {
      setFile(await readMcqFile(picked))
    } catch {
      setFile({
        rows: [],
        problems: ['This file could not be read. Save it from Excel as .xlsx or .csv.'],
      })
    }
  }

  async function handleUpload(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!file?.rows.length) return
    const form = e.currentTarget
    const slug = String(new FormData(form).get('module'))

    const saved = await save(async () => {
      // A question that is already in the module is updated, so uploading twice adds nothing.
      const ids = new Map(items.filter((m) => m.module === slug).map((m) => [m.question, m.id]))
      const now = Date.now()
      const rows = file.rows.map((row, i) => ({
        ...row,
        id: ids.get(row.question) ?? crypto.randomUUID(),
        module: slug,
        is_published: true,
        // Learners get questions by time added, so this keeps the order of the file.
        created_at: new Date(now + i).toISOString(),
      }))
      const table = createClient().from('mcqs')
      for (let i = 0; i < rows.length; i += BATCH) {
        const { error } = await table.upsert(rows.slice(i, i + BATCH))
        if (error) throw new Error(`${i} of ${rows.length} were saved. ${error.message}`)
      }
      const updated = file.rows.filter((row) => ids.has(row.question)).length
      return `${getModule(slug)?.name}: ${rows.length - updated} questions added, ${updated} updated. Learners can see them now.`
    })
    if (saved) {
      form.reset()
      setFile(null)
    }
  }

  function setPublished(item: McqItem) {
    save(async () => {
      const { error } = await createClient()
        .from('mcqs')
        .update({ is_published: !item.is_published })
        .eq('id', item.id)
      if (error) throw new Error(error.message)
      return item.is_published ? 'Question hidden.' : 'Question shown.'
    })
  }

  function remove(item: McqItem) {
    if (!window.confirm(`Delete this question?\n\n${item.question}`)) return
    save(async () => {
      const { error } = await createClient().from('mcqs').delete().eq('id', item.id)
      if (error) throw new Error(error.message)
      return 'Question deleted.'
    })
  }

  return (
    <FitScreen title="MCQs">
      <SaveMessage message={message} />
      <ScrollBox label="MCQs" className="pr-3 sm:pr-4">
        <form onSubmit={handleUpload} className={`${CARD} p-6 space-y-4 max-w-2xl`}>
          <h2 className="font-bold text-xl text-navy">Upload MCQs from Excel</h2>
          <p className="text-muted">
            The first row must hold the column names: {MCQ_COLUMNS.join(', ')}.{' '}
            <a
              href={`data:text/csv;charset=utf-8,${encodeURIComponent(SAMPLE_CSV)}`}
              download="data247-mcq-sample.csv"
              className={TEXT_LINK}
            >
              Download a sample
            </a>
          </p>
          <ModuleSelect />
          <Field label="File (.xlsx or .csv)">
            <input
              type="file"
              accept=".xlsx,.csv"
              required
              className={FIELD}
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
          </Field>
          {file && (
            <div role="status" className="text-sm">
              <p className="font-semibold">{file.rows.length} questions are ready to upload.</p>
              {file.problems.length > 0 && (
                <div className="mt-2 rounded-lg bg-bad-soft text-bad p-3">
                  <p className="font-semibold">
                    {file.problems.length} {file.problems.length === 1 ? 'problem' : 'problems'}.
                    These rows will be skipped:
                  </p>
                  <ul className="list-disc pl-5 mt-1">
                    {file.problems.slice(0, PROBLEMS_SHOWN).map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  {file.problems.length > PROBLEMS_SHOWN && (
                    <p className="mt-1">And {file.problems.length - PROBLEMS_SHOWN} more.</p>
                  )}
                </div>
              )}
            </div>
          )}
          <button type="submit" disabled={busy || !file?.rows.length} className={BTN_PRIMARY}>
            {busy ? 'Saving…' : 'Upload'}
          </button>
        </form>

        {MODULES.map((mod) => {
          const list = items.filter((m) => m.module === mod.slug)
          return (
            <ItemList key={mod.slug} title={mod.name} count={list.length}>
              {list.map((item) => (
                <Item
                  key={item.id}
                  title={item.question}
                  detail={`${item.topic ? `${item.topic} · ` : ''}${item.difficulty} · Answer ${item.correct_answer}`}
                  hidden={!item.is_published}
                >
                  <SmallButton onClick={() => setPublished(item)} disabled={busy}>
                    {item.is_published ? 'Hide' : 'Show'}
                  </SmallButton>
                  <SmallButton onClick={() => remove(item)} disabled={busy} danger>
                    Delete
                  </SmallButton>
                </Item>
              ))}
            </ItemList>
          )
        })}
      </ScrollBox>
    </FitScreen>
  )
}
