'use client'

import type { FormEvent } from 'react'
import { BTN_PRIMARY, CARD } from '@/components/ui'
import { getModule, LANGUAGES, MODULES } from '@/lib/modules'
import { createClient } from '@/lib/supabase/client'
import {
  Field,
  FIELD,
  FitScreen,
  Item,
  ItemList,
  ModuleSelect,
  ReplaceFile,
  SaveMessage,
  ScrollBox,
  SmallButton,
  useSave,
} from '../_parts'

type NoteItem = {
  id: string
  module: string
  language: string
  position: number
  title: string
  storage_path: string
  is_published: boolean
}

const MAX_MB = 50

async function uploadPdf(file: File): Promise<string> {
  if (!/\.pdf$/i.test(file.name)) throw new Error('Please choose a PDF file.')
  if (file.size > MAX_MB * 1024 * 1024) throw new Error(`The PDF is larger than ${MAX_MB} MB.`)
  const path = `uploads/${crypto.randomUUID()}.pdf`
  const { error } = await createClient()
    .storage.from('notes')
    .upload(path, file, { contentType: 'application/pdf' })
  if (error) throw new Error(error.message)
  return path
}

/** A file left behind does no harm: learners can open only files that a note points to. */
async function removePdf(path: string) {
  await createClient().storage.from('notes').remove([path])
}

export default function NoteManager({ items }: { items: NoteItem[] }) {
  const { busy, message, save } = useSave()

  async function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const values = new FormData(form)
    const slug = String(values.get('module'))
    const language = String(values.get('language'))

    const saved = await save(async () => {
      const path = await uploadPdf(values.get('file') as File)
      const last = Math.max(
        0,
        ...items.filter((n) => n.module === slug && n.language === language).map((n) => n.position)
      )
      const { error } = await createClient()
        .from('notes')
        .insert({
          module: slug,
          language,
          position: last + 1,
          title: String(values.get('title')).trim(),
          storage_path: path,
          is_published: true,
        })
      if (error) {
        await removePdf(path)
        throw new Error(error.message)
      }
      return `Note added to ${getModule(slug)?.name}. Learners can see it now.`
    })
    if (saved) form.reset()
  }

  function replacePdf(item: NoteItem, file: File) {
    save(async () => {
      const path = await uploadPdf(file)
      const { error } = await createClient()
        .from('notes')
        .update({ storage_path: path, is_published: true })
        .eq('id', item.id)
      if (error) {
        await removePdf(path)
        throw new Error(error.message)
      }
      await removePdf(item.storage_path)
      return `New PDF saved for “${item.title}”.`
    })
  }

  function setPublished(item: NoteItem) {
    save(async () => {
      const { error } = await createClient()
        .from('notes')
        .update({ is_published: !item.is_published })
        .eq('id', item.id)
      if (error) throw new Error(error.message)
      return item.is_published ? 'Note hidden.' : 'Note shown.'
    })
  }

  function remove(item: NoteItem) {
    if (!window.confirm(`Delete “${item.title}” and its PDF? This cannot be undone.`)) return
    save(async () => {
      const { error } = await createClient().from('notes').delete().eq('id', item.id)
      if (error) throw new Error(error.message)
      await removePdf(item.storage_path)
      return 'Note deleted.'
    })
  }

  return (
    <FitScreen title="Notes">
      <SaveMessage message={message} />
      <ScrollBox label="Notes" className="pr-3 sm:pr-4">
        <form onSubmit={handleAdd} className={`${CARD} p-6 space-y-4 max-w-2xl`}>
          <h2 className="font-bold text-xl text-navy">Add a note</h2>
          <p className="text-muted">The note goes to the end of its module.</p>
          <ModuleSelect />
          <Field label="Language">
            <select name="language" className={FIELD}>
              {LANGUAGES.map((l) => (
                <option key={l.value} value={l.value}>
                  {l.label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Title">
            <input name="title" required maxLength={200} className={FIELD} />
          </Field>
          <Field label="PDF">
            <input
              name="file"
              type="file"
              accept="application/pdf,.pdf"
              required
              className={FIELD}
            />
          </Field>
          <button type="submit" disabled={busy} className={BTN_PRIMARY}>
            {busy ? 'Saving…' : 'Add note'}
          </button>
        </form>

        {MODULES.flatMap((mod) =>
          LANGUAGES.map((lang) => {
            const list = items.filter((n) => n.module === mod.slug && n.language === lang.value)
            return (
              <ItemList
                key={mod.slug + lang.value}
                title={`${mod.name}, ${lang.label}`}
                count={list.length}
              >
                {list.map((item) => (
                  <Item key={item.id} title={item.title} hidden={!item.is_published}>
                    <ReplaceFile
                      label={`Replace the PDF of ${item.title}`}
                      disabled={busy}
                      onFile={(file) => replacePdf(item, file)}
                    />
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
          })
        )}
      </ScrollBox>
    </FitScreen>
  )
}
