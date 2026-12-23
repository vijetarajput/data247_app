import type { Metadata } from 'next'
import Link from 'next/link'
import {
  BTN_PRIMARY,
  CARD,
  Icon,
  LoadError,
  Page,
  ProgressBar,
  ProgressRing,
} from '@/components/ui'
import { firstName } from '@/lib/auth/names'
import { requireUser } from '@/lib/auth/require-user'
import { getModule, MODULES } from '@/lib/modules'
import { lastSevenDays, dayKey } from '@/lib/week'

export const metadata: Metadata = { title: 'Dashboard' }

type Note = { id: string; module: string; language: string; title: string }

/** The first unread note of the track read last, or of any track. */
function findNext(notes: Note[], done: Set<string>, lastId: string | undefined) {
  const last = notes.find((n) => n.id === lastId)
  const unread = notes.filter((n) => !done.has(n.id))
  return (
    unread.find((n) => n.module === last?.module && n.language === last.language) ??
    MODULES.map((m) => unread.find((n) => n.module === m.slug)).find((n) => n)
  )
}

export default async function DashboardPage() {
  const { supabase, user } = await requireUser()
  const week = lastSevenDays()
  const [notes, progress, answered, correct, recent] = await Promise.all([
    supabase
      .from('notes')
      .select('id, module, language, title')
      .eq('is_published', true)
      .order('position'),
    supabase
      .from('note_progress')
      .select('note_id, completed_at')
      .order('completed_at', { ascending: false }),
    supabase.from('mcq_answers').select('mcq_id', { count: 'exact', head: true }),
    supabase
      .from('mcq_answers')
      .select('mcq_id', { count: 'exact', head: true })
      .eq('is_correct', true),
    supabase.from('mcq_answers').select('answered_at').gte('answered_at', week.since),
  ])

  if (notes.error || progress.error || answered.error || correct.error || recent.error) {
    return (
      <Page>
        <LoadError />
      </Page>
    )
  }

  const name = firstName(user.name)
  const all: Note[] = notes.data
  const done = new Set(progress.data.map((p) => p.note_id as string))
  const doneCount = all.filter((n) => done.has(n.id)).length
  const next = findNext(all, done, progress.data[0]?.note_id)
  const nextModule = next && getModule(next.module)
  const track = all.filter((n) => n.module === next?.module && n.language === next.language)

  const activeDays = new Set([
    ...progress.data.map((p) => dayKey(new Date(p.completed_at))),
    ...recent.data.map((a) => dayKey(new Date(a.answered_at))),
  ])
  const answeredCount = answered.count ?? 0
  const correctCount = correct.count ?? 0

  return (
    <Page>
      <h1 className="font-bold text-[26px] lg:text-[30px] leading-tight tracking-tight text-navy mb-6">
        {name ? `Welcome, ${name}` : 'Welcome'}
      </h1>

      {next && nextModule ? (
        <section
          aria-label="Next note"
          className="rounded-xl bg-navy text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="min-w-0 md:max-w-xl">
            <p className="text-haze">
              {doneCount > 0 ? 'Continue' : 'Start with'} {nextModule.name}
            </p>
            <h2 className="font-bold text-2xl sm:text-[28px] leading-tight tracking-tight mt-1">
              {next.title}
            </h2>
            <p className="mt-2 text-haze text-[15px]">
              Note {track.findIndex((n) => n.id === next.id) + 1} of {track.length}
            </p>
          </div>
          <Link
            href={`/notes/${next.module}/${next.id}`}
            className="shrink-0 self-start md:self-auto inline-flex items-center gap-2 rounded-lg bg-white text-navy font-semibold px-6 min-h-12 hover:bg-azure-soft transition-colors"
          >
            Read this note
            <Icon name="arrow_forward" className="text-[20px]" />
          </Link>
        </section>
      ) : (
        <section className="rounded-xl bg-navy text-white p-6 sm:p-8">
          <h2 className="font-bold text-[26px]">
            {all.length > 0 ? 'You have completed every note' : 'Notes are on their way'}
          </h2>
          <Link href="/mcq" className={`${BTN_PRIMARY} mt-5`}>
            Practise MCQs
          </Link>
        </section>
      )}

      <div className="grid lg:grid-cols-[1.15fr_1fr] gap-5 mt-5">
        <section className={`${CARD} p-6 flex flex-col`}>
          <h2 className="font-bold text-lg text-navy">Your notes</h2>
          <div className="mt-5 flex-1 flex flex-col sm:flex-row items-center gap-7">
            <ProgressRing value={doneCount} total={all.length} className="w-36 h-36">
              <span className="font-bold text-3xl text-navy">{doneCount}</span>
              <span className="text-sm text-muted">of {all.length}</span>
            </ProgressRing>
            <ul className="w-full space-y-3.5">
              {MODULES.map((m) => {
                const list = all.filter((n) => n.module === m.slug)
                const count = list.filter((n) => done.has(n.id)).length
                return (
                  <li key={m.slug}>
                    <Link
                      href={`/notes/${m.slug}?lang=${list[0]?.language ?? 'hi'}`}
                      className="block group"
                    >
                      <span className="flex justify-between text-[15px] mb-1.5">
                        <span className="font-semibold group-hover:underline">{m.name}</span>
                        <span className="text-muted tabular-nums">
                          {count}/{list.length}
                        </span>
                      </span>
                      <ProgressBar
                        value={count}
                        total={list.length}
                        label={`${m.name} notes completed`}
                      />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        <div className="grid gap-5">
          <section className={`${CARD} p-6`}>
            <h2 className="font-bold text-lg text-navy">Last 7 days</h2>
            <ol className="mt-4 grid grid-cols-7 gap-1.5">
              {week.days.map((day) => {
                const active = activeDays.has(day.key)
                return (
                  <li key={day.key} className="text-center">
                    <span
                      className={`mx-auto w-9 h-9 rounded-lg flex items-center justify-center ${
                        active ? 'bg-azure text-white' : 'bg-ground text-faint'
                      }`}
                    >
                      {active ? (
                        <Icon name="check" className="text-[20px]" />
                      ) : (
                        <span className="text-sm">{day.date}</span>
                      )}
                    </span>
                    <span className="block text-[13px] text-muted mt-1.5">{day.label}</span>
                    <span className="sr-only">{active ? 'studied' : 'no study yet'}</span>
                  </li>
                )
              })}
            </ol>
          </section>

          <section className={`${CARD} p-6`}>
            <h2 className="font-bold text-lg text-navy">MCQ practice</h2>
            {answeredCount > 0 ? (
              <>
                <p className="mt-2 text-muted">
                  <strong className="font-bold text-3xl text-navy mr-1.5">{correctCount}</strong>
                  correct out of {answeredCount} answered
                </p>
                <ProgressBar
                  value={correctCount}
                  total={answeredCount}
                  label="Correct answers"
                  className="mt-3"
                />
              </>
            ) : (
              <p className="mt-2 text-muted">
                Your score will appear here after the first question.
              </p>
            )}
            <Link
              href="/mcq"
              className="mt-3 inline-flex items-center gap-1 min-h-10 font-semibold text-azure hover:underline underline-offset-4"
            >
              Go to MCQs
              <Icon name="arrow_forward" className="text-[18px]" />
            </Link>
          </section>
        </div>
      </div>
    </Page>
  )
}
