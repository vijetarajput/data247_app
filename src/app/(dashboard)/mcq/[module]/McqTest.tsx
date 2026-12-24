'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import RichText from '@/components/RichText'
import { BTN_PRIMARY, BTN_QUIET, CARD, Icon, ProgressBar, ProgressRing } from '@/components/ui'
import { createClient } from '@/lib/supabase/client'

const LETTERS = ['A', 'B', 'C', 'D'] as const
type Letter = (typeof LETTERS)[number]

export type Question = {
  id: string
  topic: string
  difficulty: string
  question: string
  option_a: string
  option_b: string
  option_c: string
  option_d: string
}

type Answers = Record<string, Letter>
/** Fetched only after the learner submits, so the test page does not hold the answers. */
type AnswerKey = Record<string, { correct_answer: Letter; explanation: string }>
type Status = 'current' | 'answered' | 'correct' | 'wrong' | 'empty'

/** Kept in the browser, so a refresh or a closed tab does not lose the test. */
type SavedTest = { answers: Answers; index: number; submitted: boolean }

function readSaved(storageKey: string): SavedTest | null {
  try {
    return JSON.parse(localStorage.getItem(storageKey) ?? 'null')
  } catch {
    return null
  }
}

function writeSaved(storageKey: string, test: SavedTest) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(test))
  } catch {
    // Storage is full or blocked. The test still works, but a refresh starts it again.
  }
}

const TILE: Record<Status, string> = {
  current: 'bg-azure border-azure text-white',
  answered: 'bg-azure-soft border-azure text-azure',
  correct: 'bg-good-soft border-good text-good',
  wrong: 'bg-bad-soft border-bad text-bad',
  empty: 'bg-ground border-line-strong text-muted',
}

const STATUS_LABEL: Record<Status, string> = {
  current: 'current question',
  answered: 'answered',
  correct: 'correct',
  wrong: 'wrong',
  empty: 'not answered',
}

/** One numbered button for each question. */
function QuestionGrid({
  statuses,
  onOpen,
}: {
  statuses: Status[]
  onOpen: (index: number) => void
}) {
  return (
    <ol className="grid grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))] gap-2">
      {statuses.map((status, i) => (
        <li key={i}>
          <button
            type="button"
            aria-label={`Question ${i + 1}, ${STATUS_LABEL[status]}`}
            onClick={() => onOpen(i)}
            className={`w-full h-11 rounded-lg border font-semibold tabular-nums transition-colors hover:border-navy ${TILE[status]}`}
          >
            {i + 1}
          </button>
        </li>
      ))}
    </ol>
  )
}

function optionText(question: Question, letter: Letter) {
  return question[`option_${letter.toLowerCase() as Lowercase<Letter>}`]
}

function QuestionText({ question }: { question: Question }) {
  return (
    <>
      <p className="mt-6 flex flex-wrap gap-x-3 text-sm font-semibold text-muted">
        {question.topic && <span className="text-azure">{question.topic}</span>}
        {question.difficulty}
      </p>
      <div className="font-semibold text-lg sm:text-xl leading-snug mt-2">
        <RichText>{question.question}</RichText>
      </div>
    </>
  )
}

function OptionLetter({ letter, className }: { letter: Letter; className: string }) {
  return (
    <span
      className={`w-9 h-9 shrink-0 rounded-md flex items-center justify-center font-semibold ${className}`}
    >
      {letter}
    </span>
  )
}

export default function McqTest({
  questions,
  moduleSlug,
  userId,
}: {
  questions: Question[]
  moduleSlug: string
  userId: string
}) {
  const storageKey = `data247-mcq-${moduleSlug}-${userId}`
  const [ready, setReady] = useState(false)
  const [answers, setAnswers] = useState<Answers>({})
  const [index, setIndex] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [answerKey, setAnswerKey] = useState<AnswerKey | null>(null)
  const [reviewing, setReviewing] = useState(false)
  const [busy, setBusy] = useState(false)
  const [loadFailed, setLoadFailed] = useState(false)
  const [saveFailed, setSaveFailed] = useState(false)
  const top = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  const current = questions[index]
  const answeredCount = questions.filter((q) => answers[q.id]).length
  const unanswered = questions.length - answeredCount

  useEffect(() => {
    const saved = readSaved(storageKey)
    if (saved) {
      setAnswers(saved.answers)
      setIndex(Math.min(saved.index, questions.length - 1))
      setSubmitted(saved.submitted)
      if (saved.submitted) loadAnswerKey()
    }
    setReady(true)
    // Runs once, to bring back a test that was left open.
  }, [])

  useEffect(() => {
    if (ready) writeSaved(storageKey, { answers, index, submitted })
  }, [ready, storageKey, answers, index, submitted])

  function scrollToTop() {
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView()
  }

  function open(nextIndex: number) {
    setIndex(nextIndex)
    scrollToTop()
  }

  async function loadAnswerKey(): Promise<AnswerKey | null> {
    setLoadFailed(false)
    const { data, error } = await createClient()
      .from('mcqs')
      .select('id, correct_answer, explanation')
      .eq('module', moduleSlug)
      .eq('is_published', true)
    if (error) {
      setLoadFailed(true)
      return null
    }
    const key: AnswerKey = Object.fromEntries(data.map((row) => [row.id, row]))
    setAnswerKey(key)
    return key
  }

  /** Saves the answers for the dashboard score. */
  async function saveAnswers(key: AnswerKey) {
    const now = new Date().toISOString()
    const rows = questions
      .filter((q) => answers[q.id] && key[q.id])
      .map((q) => ({
        mcq_id: q.id,
        selected: answers[q.id],
        is_correct: answers[q.id] === key[q.id].correct_answer,
        answered_at: now,
      }))
    if (rows.length === 0) return
    const { error } = await createClient().from('mcq_answers').upsert(rows)
    setSaveFailed(!!error)
  }

  async function submit() {
    dialog.current?.close()
    setBusy(true)
    const key = await loadAnswerKey()
    if (key) {
      setSubmitted(true)
      setReviewing(false)
      scrollToTop()
      await saveAnswers(key)
    }
    setBusy(false)
  }

  async function retrySave() {
    if (!answerKey) return
    setBusy(true)
    await saveAnswers(answerKey)
    setBusy(false)
  }

  function restart() {
    setAnswers({})
    setIndex(0)
    setSubmitted(false)
    setAnswerKey(null)
    setReviewing(false)
    setSaveFailed(false)
    scrollToTop()
  }

  function resultOf(q: Question): Status {
    if (!answers[q.id] || !answerKey?.[q.id]) return 'empty'
    return answers[q.id] === answerKey[q.id].correct_answer ? 'correct' : 'wrong'
  }

  if (!ready) return <div className={`${CARD} min-h-96`} />

  /* ---------- Test ---------- */

  if (!submitted) {
    const isLast = index === questions.length - 1
    return (
      <div ref={top} className="scroll-mt-20">
        <div className={`${CARD} p-5 sm:p-8`}>
          <div className="flex items-center justify-between gap-4 text-sm font-semibold text-muted">
            <h2>
              Question {index + 1} of {questions.length}
            </h2>
            <p className="tabular-nums">{answeredCount} answered</p>
          </div>
          <ProgressBar
            value={answeredCount}
            total={questions.length}
            label="Questions answered"
            className="mt-3"
          />
          <QuestionText question={current} />

          <fieldset className="mt-6 space-y-3 min-w-0">
            <legend className="sr-only">Choose one answer</legend>
            {LETTERS.map((letter) => {
              const chosen = answers[current.id] === letter
              return (
                <label
                  key={letter}
                  className={`flex items-center gap-4 p-3 rounded-lg border cursor-pointer transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-azure ${
                    chosen
                      ? 'border-azure bg-azure-soft'
                      : 'border-line-strong bg-white hover:border-navy hover:bg-ground'
                  }`}
                >
                  <input
                    type="radio"
                    name={current.id}
                    checked={chosen}
                    onChange={() => setAnswers({ ...answers, [current.id]: letter })}
                    className="sr-only"
                  />
                  <OptionLetter
                    letter={letter}
                    className={chosen ? 'bg-azure text-white' : 'bg-ground text-navy'}
                  />
                  <RichText>{optionText(current, letter)}</RichText>
                </label>
              )
            })}
          </fieldset>

          {loadFailed && (
            <p role="alert" className="mt-5 rounded-lg bg-bad-soft text-bad font-semibold p-4">
              Your test was not submitted. Your answers are safe. Check your internet and submit
              again.
            </p>
          )}

          <div className="mt-6 grid grid-cols-2 sm:flex gap-3">
            <button
              type="button"
              className={BTN_QUIET}
              disabled={index === 0}
              onClick={() => open(index - 1)}
            >
              Previous
            </button>
            <button
              type="button"
              className={isLast ? BTN_QUIET : BTN_PRIMARY}
              disabled={isLast}
              onClick={() => open(index + 1)}
            >
              Next
            </button>
            <button
              type="button"
              className={`${isLast ? BTN_PRIMARY : BTN_QUIET} col-span-2 sm:ml-auto`}
              disabled={busy}
              onClick={() => dialog.current?.showModal()}
            >
              {busy ? 'Submitting…' : 'Submit test'}
            </button>
          </div>
        </div>

        <details className={`${CARD} group mt-4`}>
          <summary className="flex items-center justify-between gap-3 px-5 sm:px-8 min-h-14 cursor-pointer list-none font-semibold text-navy [&::-webkit-details-marker]:hidden">
            All questions
            <Icon
              name="chevron_right"
              className="text-azure transition-transform group-open:rotate-90"
            />
          </summary>
          <div className="px-5 sm:px-8 pb-6">
            <QuestionGrid
              statuses={questions.map((q, i) =>
                i === index ? 'current' : answers[q.id] ? 'answered' : 'empty'
              )}
              onOpen={open}
            />
          </div>
        </details>

        <dialog
          ref={dialog}
          aria-labelledby="submit-title"
          className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl bg-white text-ink p-6 backdrop:bg-navy-deep/50"
        >
          <h2 id="submit-title" className="font-semibold text-xl text-navy">
            Are you sure you want to submit?
          </h2>
          {unanswered > 0 && (
            <p className="mt-2 text-muted">
              You have {unanswered} unanswered {unanswered === 1 ? 'question' : 'questions'}.
            </p>
          )}
          <div className="mt-6 flex flex-wrap justify-end gap-3">
            <button type="button" className={BTN_QUIET} onClick={() => dialog.current?.close()}>
              Cancel
            </button>
            <button type="button" className={BTN_PRIMARY} onClick={submit}>
              Submit
            </button>
          </div>
        </dialog>
      </div>
    )
  }

  /* ---------- Answers not loaded yet, after a refresh ---------- */

  if (!answerKey) {
    return (
      <div className={`${CARD} p-8 text-center`} role="status">
        <p className="font-semibold text-navy">
          {loadFailed ? 'We could not load your result.' : 'Loading your result…'}
        </p>
        {loadFailed && (
          <button type="button" className={`${BTN_PRIMARY} mt-5`} onClick={loadAnswerKey}>
            Try again
          </button>
        )}
      </div>
    )
  }

  const statuses = questions.map(resultOf)

  /* ---------- One question, with its answer ---------- */

  if (reviewing) {
    const key = answerKey[current.id]
    const status = statuses[index]
    const selected = answers[current.id]
    return (
      <div ref={top} className="scroll-mt-20">
        <button
          type="button"
          onClick={() => {
            setReviewing(false)
            scrollToTop()
          }}
          className="inline-flex items-center gap-1.5 min-h-10 text-sm font-semibold text-muted hover:text-navy mb-2"
        >
          <Icon name="arrow_back" className="text-[20px]" />
          Back to result
        </button>
        <div className={`${CARD} p-5 sm:p-8`}>
          <div className="flex items-center justify-between gap-4 text-sm font-semibold">
            <h2 className="text-muted">
              Question {index + 1} of {questions.length}
            </h2>
            <p className={`rounded-lg border px-2.5 py-1 ${TILE[status]}`}>
              {status === 'correct' ? 'Correct' : status === 'wrong' ? 'Wrong' : 'Not answered'}
            </p>
          </div>
          <QuestionText question={current} />

          <ul className="mt-6 space-y-3">
            {LETTERS.map((letter) => {
              const isAnswer = letter === key?.correct_answer
              const isWrong = letter === selected && !isAnswer
              return (
                <li
                  key={letter}
                  className={`flex items-center gap-4 p-3 rounded-lg border ${
                    isAnswer
                      ? 'border-good bg-good-soft'
                      : isWrong
                        ? 'border-bad bg-bad-soft'
                        : 'border-line'
                  }`}
                >
                  <OptionLetter
                    letter={letter}
                    className={
                      isAnswer
                        ? 'bg-good text-white'
                        : isWrong
                          ? 'bg-bad text-white'
                          : 'bg-ground text-navy'
                    }
                  />
                  <div className="min-w-0">
                    {(isAnswer || letter === selected) && (
                      <p className={`text-sm font-semibold ${isAnswer ? 'text-good' : 'text-bad'}`}>
                        {letter !== selected
                          ? 'Correct answer'
                          : isAnswer
                            ? 'Your answer, correct'
                            : 'Your answer'}
                      </p>
                    )}
                    <RichText>{optionText(current, letter)}</RichText>
                  </div>
                </li>
              )
            })}
          </ul>

          {key?.explanation && (
            <section className="mt-5 rounded-lg bg-azure-soft p-5">
              <h3 className="font-semibold text-navy mb-2">Explanation</h3>
              <RichText>{key.explanation}</RichText>
            </section>
          )}

          <div className="mt-6 grid grid-cols-2 sm:flex gap-3">
            <button
              type="button"
              className={BTN_QUIET}
              disabled={index === 0}
              onClick={() => open(index - 1)}
            >
              Previous
            </button>
            <button
              type="button"
              className={BTN_QUIET}
              disabled={index === questions.length - 1}
              onClick={() => open(index + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    )
  }

  /* ---------- Result ---------- */

  const count = (status: Status) => statuses.filter((s) => s === status).length
  const score = count('correct')
  const toRevise = [
    ...new Set(questions.filter((q, i) => statuses[i] === 'wrong' && q.topic).map((q) => q.topic)),
  ]

  return (
    <div ref={top} className={`${CARD} scroll-mt-20 p-5 sm:p-8`}>
      <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
        <ProgressRing value={score} total={questions.length} className="w-36 h-36">
          <span className="font-semibold text-3xl text-navy">
            {score}/{questions.length}
          </span>
          <span className="text-sm text-muted">correct</span>
        </ProgressRing>
        <div className="w-full">
          <h2 className="font-semibold text-2xl text-navy text-center sm:text-left">Your result</h2>
          <dl className="mt-4 grid grid-cols-3 gap-2 sm:gap-3 text-center">
            {(
              [
                ['correct', 'Correct'],
                ['wrong', 'Wrong'],
                ['empty', 'Not answered'],
              ] as const
            ).map(([status, label]) => (
              <div key={status} className={`flex flex-col-reverse justify-end rounded-lg border p-2 ${TILE[status]}`}>
                <dt className="text-[13px] sm:text-sm font-semibold">{label}</dt>
                <dd className="font-semibold text-2xl tabular-nums">{count(status)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {saveFailed && (
        <div role="alert" className="mt-5 rounded-lg bg-bad-soft text-bad font-semibold p-4">
          This score was not saved to your dashboard.{' '}
          <button type="button" className="underline" disabled={busy} onClick={retrySave}>
            Try again
          </button>
        </div>
      )}

      <h3 className="font-semibold text-lg text-navy mt-8">All questions</h3>
      <p className="text-muted mt-1 mb-4">Click a number to see the answer and why.</p>
      <QuestionGrid
        statuses={statuses}
        onOpen={(i) => {
          setReviewing(true)
          open(i)
        }}
      />

      {toRevise.length > 0 && (
        <>
          <h3 className="font-semibold text-lg text-navy mt-8">Revise these topics</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {toRevise.map((topic) => (
              <li key={topic} className="rounded-lg bg-azure-soft px-3 py-1.5 font-semibold">
                {topic}
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" className={BTN_PRIMARY} onClick={restart}>
          Take the test again
        </button>
        <Link href={`/notes/${moduleSlug}`} className={BTN_QUIET}>
          Open notes
        </Link>
      </div>
    </div>
  )
}
