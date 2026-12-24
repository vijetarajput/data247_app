'use client'

import type { FormEvent } from 'react'
import { BTN_PRIMARY, CARD } from '@/components/ui'
import { getModule, MODULES } from '@/lib/modules'
import { createClient } from '@/lib/supabase/client'
import { youtubeEmbedUrl } from '@/lib/youtube'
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

type VideoItem = {
  id: string
  module: string
  position: number
  title: string
  description: string
  embed_url: string
  is_published: boolean
}

export default function VideoManager({ items }: { items: VideoItem[] }) {
  const { busy, message, save } = useSave()

  async function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const values = new FormData(form)
    const slug = String(values.get('module'))

    const saved = await save(async () => {
      const embedUrl = youtubeEmbedUrl(String(values.get('link')))
      if (!embedUrl) throw new Error('This is not a YouTube video link.')
      const last = Math.max(0, ...items.filter((v) => v.module === slug).map((v) => v.position))
      const { error } = await createClient()
        .from('video_lectures')
        .insert({
          module: slug,
          position: last + 1,
          title: String(values.get('title')).trim(),
          description: String(values.get('description')).trim(),
          embed_url: embedUrl,
          is_published: true,
        })
      if (error) throw new Error(error.message)
      return `Video added to ${getModule(slug)?.name}. Learners can see it now.`
    })
    if (saved) form.reset()
  }

  function setPublished(item: VideoItem) {
    save(async () => {
      const { error } = await createClient()
        .from('video_lectures')
        .update({ is_published: !item.is_published })
        .eq('id', item.id)
      if (error) throw new Error(error.message)
      return item.is_published ? 'Video hidden.' : 'Video shown.'
    })
  }

  function remove(item: VideoItem) {
    if (!window.confirm(`Delete “${item.title}”? The video stays on YouTube.`)) return
    save(async () => {
      const { error } = await createClient().from('video_lectures').delete().eq('id', item.id)
      if (error) throw new Error(error.message)
      return 'Video deleted.'
    })
  }

  return (
    <FitScreen title="Videos">
      <SaveMessage message={message} />
      <ScrollBox label="Videos" className="pr-3 sm:pr-4">
        <form onSubmit={handleAdd} className={`${CARD} p-6 space-y-4 max-w-2xl`}>
          <h2 className="font-bold text-xl text-navy">Add a video lecture</h2>
          <p className="text-muted">
            Upload the video to YouTube first, as Unlisted or Public. Private videos do not play
            here.
          </p>
          <ModuleSelect />
          <Field label="Title">
            <input name="title" required maxLength={200} className={FIELD} />
          </Field>
          <Field label="YouTube link">
            <input
              name="link"
              type="url"
              required
              placeholder="https://youtu.be/…"
              className={FIELD}
            />
          </Field>
          <Field label="Description (optional)">
            <textarea name="description" rows={3} className={FIELD} />
          </Field>
          <button type="submit" disabled={busy} className={BTN_PRIMARY}>
            {busy ? 'Saving…' : 'Add video'}
          </button>
        </form>

        {MODULES.map((mod) => {
          const list = items.filter((v) => v.module === mod.slug)
          return (
            <ItemList key={mod.slug} title={mod.name} count={list.length}>
              {list.map((item) => (
                <Item
                  key={item.id}
                  title={item.title}
                  detail={item.description}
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
