'use client'

import { useEffect, useRef, useState } from 'react'
import { BTN_PRIMARY, BTN_QUIET, CARD, Icon, ProgressBar, ProgressRing } from '@/components/ui'
import { getModule, type Language } from '@/lib/modules'
import type { InterviewQuestion } from './InterviewPrep'

type Mark = 'knew' | 'revise'

/** Kept in the browser, so a refresh does not lose the round. */
type Round = {
  marks: Record<string, Mark>
  /** Which set of questions, from 0. */
  set: number
  /** Position inside the set. */
  index: number
  /** Ids in this round when only the questions to revise are being practised. */
  only: string[] | null
}

/** A short round that fits in one sitting. */
const SET_SIZE = 10

const NEW_ROUND: Round = { marks: {}, set: 0, index: 0, only: null }

function readRound(storageKey: string): Round {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? '{}')
    // Rounds saved before there were sets have a position that no longer fits. Their marks do.
    return 'set' in saved ? { ...NEW_ROUND, ...saved } : { ...NEW_ROUND, marks: saved.marks ?? {} }
  } catch {
    return NEW_ROUND
  }
}

function writeRound(storageKey: string, round: Round) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(round))
  } catch {
    // Storage is full or blocked. Practice still works, but a refresh starts it again.
  }
}

const TILE = {
  current: 'bg-azure border-azure text-white',
  knew: 'bg-good-soft border-good text-good',
  revise: 'bg-bad-soft border-bad text-bad',
  empty: 'bg-ground border-line-strong text-muted',
}

const TILE_LABEL = {
  current: 'current question',
  knew: 'knew it',
  revise: 'to revise',
  empty: 'not done',
}

function Answer({ text, code }: { text: string; code: string }) {
  return (
    <>
      <p className="mt-2 break-words">{text}</p>
      {code && (
        <pre
          tabIndex={0}
          className="mt-4 overflow-x-auto whitespace-pre-wrap sm:whitespace-pre rounded-lg bg-ground border border-line p-4 text-sm leading-relaxed font-mono"
        >
          {code}
        </pre>
      )}
    </>
  )
}

function Examples({ text, lang }: { text: string; lang: Language }) {
  const [guidance, ...examples] = text.split('\n\n')
  return (
    <div className="mt-5">
      <p className="rounded-lg bg-azure-soft p-4 break-words">{guidance}</p>
      {examples.length > 0 && (
        <>
          <h3 className="mt-5 font-semibold text-navy">
            {lang === 'hi' ? 'Aise bol sakte ho' : 'You can say it like this'}
          </h3>
          <ol className="mt-3 grid gap-3">
            {examples.map((example, i) => (
              <li key={example} className="rounded-lg border border-line bg-ground p-4 break-words">
                <span className="block text-sm font-semibold text-azure">Example {i + 1}</span>
                <span className="block mt-1">{example}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-sm text-muted">
            {lang === 'hi'
              ? 'Yeh sirf examples hain. Interview mein apni baat aur apne numbers bolo.'
              : 'These are only examples. In the interview, use your own story and numbers.'}
          </p>
        </>
      )}
    </div>
  )
}

/** One question at a time: answer it, answer the interviewer's next question, then mark it. */
export default function PracticeRound({
  questions,
  lang,
  storageKey,
  withNotepad,
  withExamples,
}: {
  questions: InterviewQuestion[]
  lang: Language
  storageKey: string
  withNotepad: boolean
  /** Shows the guidance and sample answers at once, for questions that have no single answer. */
  withExamples: boolean
}) {
  const [round, setRound] = useState<Round | null>(null)
  /** True once the learner has moved on to the interviewer's next question. */
  const [followUp, setFollowUp] = useState(false)
  const [hintOpen, setHintOpen] = useState(false)
  const [answerOpen, setAnswerOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const top = useRef<HTMLDivElement>(null)
  const question = useRef<HTMLParagraphElement>(null)

  useEffect(() => setRound(readRound(storageKey)), [storageKey])

  useEffect(() => {
    if (round) writeRound(storageKey, round)
  }, [round, storageKey])

  if (!round) return <div className={`${CARD} min-h-96`} />

  const { marks, only } = round
  const sets = Array.from({ length: Math.ceil(questions.length / SET_SIZE) }, (_, i) =>
    questions.slice(i * SET_SIZE, (i + 1) * SET_SIZE)
  )
  const set = Math.min(round.set, sets.length - 1)
  const wholeSet = sets[set] ?? []
  const list = only ? wholeSet.filter((q) => only.includes(q.id)) : wholeSet
  const index = Math.min(round.index, list.length)
  const current = list[index]
  const knew = list.filter((q) => marks[q.id] === 'knew').length
  const done = list.filter((q) => marks[q.id]).length

  function go(next: Partial<Round>) {
    setRound({ ...round!, ...next })
    startPart(false)
    scrollToTop()
  }

  /** Scrolls the box around this card, which InterviewPrep draws. */
  function scrollToTop() {
    const box = top.current?.closest('.scroll-box')
    if (box && box.scrollTop > top.current!.offsetTop) box.scrollTop = top.current!.offsetTop
  }

  function startPart(isFollowUp: boolean) {
    setFollowUp(isFollowUp)
    setHintOpen(false)
    setAnswerOpen(false)
    setDraft('')
  }

  const setPicker = sets.length > 1 && (
    <div className="mb-3 flex items-center justify-between gap-3">
      <select
        aria-label="Set"
        value={set}
        onChange={(e) => go({ set: Number(e.target.value), index: 0, only: null })}
        className="min-h-11 min-w-0 rounded-lg border border-line-strong bg-white px-3 text-base sm:text-[15px] font-semibold text-navy cursor-pointer"
      >
        {sets.map((s, i) => {
          const left = s.filter((q) => !marks[q.id]).length
          return (
            <option key={s[0].id} value={i}>
              Set {i + 1} of {sets.length}
              {left === 0 ? ' (done)' : ''}
            </option>
          )
        })}
      </select>
      <p className="shrink-0 text-sm font-semibold text-muted tabular-nums">
        {questions.filter((q) => marks[q.id]).length} of {questions.length} done
      </p>
    </div>
  )

  const grid = (
    <ol className="grid grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))] gap-2">
      {list.map((q, i) => {
        const status = i === index ? 'current' : (marks[q.id] ?? 'empty')
        return (
          <li key={q.id}>
            <button
              type="button"
              aria-label={`Question ${i + 1}, ${TILE_LABEL[status]}`}
              onClick={() => go({ index: i })}
              className={`w-full h-11 rounded-lg border font-semibold tabular-nums transition-colors hover:border-navy ${TILE[status]}`}
            >
              {i + 1}
            </button>
          </li>
        )
      })}
    </ol>
  )

  /* ---------- Result ---------- */

  if (!current) {
    const toRevise = list.filter((q) => marks[q.id] !== 'knew')
    const hasNextSet = set < sets.length - 1
    return (
      <div ref={top}>
        {setPicker}
        <div className={`${CARD} p-5 sm:p-8`}>
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
            <ProgressRing value={knew} total={list.length} className="w-36 h-36">
              <span className="font-semibold text-3xl text-navy">
                {knew}/{list.length}
              </span>
              <span className="text-sm text-muted">knew it</span>
            </ProgressRing>
            <div className="text-center sm:text-left">
              <h2 className="font-semibold text-2xl text-navy">
                {toRevise.length === 0 ? 'You knew every answer' : sets.length > 1 ? `Set ${set + 1} complete` : 'Round complete'}
              </h2>
              <p className="mt-2 text-muted">
                {toRevise.length === 0
                  ? hasNextSet
                    ? 'Go on to the next set.'
                    : 'Try the next section now.'
                  : `Practise the other ${toRevise.length} once more. It is quicker the second time.`}
              </p>
              <div className="mt-5 flex flex-wrap justify-center sm:justify-start gap-3">
                {toRevise.length > 0 && (
                  <button
                    type="button"
                    className={BTN_PRIMARY}
                    onClick={() => {
                      const ids = toRevise.map((q) => q.id)
                      const kept = Object.entries(marks).filter(([id]) => !ids.includes(id))
                      go({ marks: Object.fromEntries(kept), index: 0, only: ids })
                    }}
                  >
                    Revise {toRevise.length} {toRevise.length === 1 ? 'question' : 'questions'}
                  </button>
                )}
                {hasNextSet && (
                  <button
                    type="button"
                    className={toRevise.length > 0 ? BTN_QUIET : BTN_PRIMARY}
                    onClick={() => go({ set: set + 1, index: 0, only: null })}
                  >
                    Next set
                  </button>
                )}
                <button
                  type="button"
                  className={toRevise.length > 0 || hasNextSet ? BTN_QUIET : BTN_PRIMARY}
                  onClick={() => {
                    const ids = wholeSet.map((q) => q.id)
                    const kept = Object.entries(marks).filter(([id]) => !ids.includes(id))
                    go({ marks: Object.fromEntries(kept), index: 0, only: null })
                  }}
                >
                  Start again
                </button>
              </div>
            </div>
          </div>
          <h3 className="font-semibold text-lg text-navy mt-8">
            {sets.length > 1 ? 'Questions in this set' : 'All questions'}
          </h3>
          <p className="text-muted mt-1 mb-4">Green: you knew it. Red: revise. Click to open one.</p>
          {grid}
        </div>
      </div>
    )
  }

  /* ---------- One question ---------- */

  const first = {
    question: lang === 'hi' ? current.first_question_hi : current.first_question_en,
    hint: lang === 'hi' ? current.first_hint_hi : current.first_hint_en,
    answer: lang === 'hi' ? current.first_answer_hi : current.first_answer_en,
    code: current.first_code,
  }
  const next = {
    question: lang === 'hi' ? current.question_hi : current.question_en,
    hint: lang === 'hi' ? current.hint_hi : current.hint_en,
    answer: lang === 'hi' ? current.answer_hi : current.answer_en,
    code: current.code,
  }
  const hasFirst = first.question !== ''
  const onFirst = hasFirst && !followUp
  const isOpen = answerOpen || withExamples
  const text = onFirst ? first : next

  function mark(value: Mark) {
    go({ marks: { ...marks, [current.id]: value }, index: index + 1 })
  }

  return (
    <div ref={top}>
      {setPicker}
      <div className={`${CARD} p-5 sm:p-8`}>
        <div className="flex items-center justify-between gap-4 text-sm font-semibold text-muted">
          <h2>
            {only ? 'Revision' : 'Question'} {index + 1} of {list.length}
          </h2>
          <p className="tabular-nums">{knew} known</p>
        </div>
        <ProgressBar value={done} total={list.length} label="Questions done" className="mt-3" />

        <p className="mt-6 text-sm font-semibold text-azure">
          {getModule(current.module)?.name ?? 'Project'}
        </p>
        {hasFirst && followUp && (
          <details className="group mt-3 rounded-lg bg-ground border border-line">
            <summary className="flex items-center justify-between gap-3 px-4 py-3 min-h-11 cursor-pointer list-none font-semibold text-muted [&::-webkit-details-marker]:hidden">
              {first.question}
              <Icon
                name="chevron_right"
                className="shrink-0 text-azure transition-transform group-open:rotate-90"
              />
            </summary>
            <div className="px-4 pb-4">
              {withExamples ? (
                <Examples text={first.answer} lang={lang} />
              ) : (
                <Answer text={first.answer} code={first.code} />
              )}
            </div>
          </details>
        )}
        {hasFirst && followUp && (
          <p className="mt-5 text-sm font-semibold text-muted">
            {lang === 'hi' ? 'Interviewer ka agla question' : 'The interviewer asks next'}
          </p>
        )}
        <p ref={question} tabIndex={-1} className="mt-2 outline-none font-semibold text-xl sm:text-2xl leading-snug text-navy break-words">
          {text.question}
        </p>

        {withNotepad && (
          <label className="block mt-5">
            <span className="text-sm font-semibold text-muted">Write your answer (optional)</span>
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={3}
              spellCheck={false}
              autoCapitalize="off"
              className="mt-2 block w-full rounded-lg border border-line-strong bg-white p-3 font-mono text-base sm:text-sm leading-relaxed"
            />
          </label>
        )}

        <div aria-live="polite">
          {hintOpen && text.hint && (
            <p className="mt-5 rounded-lg bg-azure-soft p-4">
              <span className="font-semibold text-azure">Hint: </span>
              {text.hint}
            </p>
          )}
          {withExamples && <Examples text={text.answer} lang={lang} />}
          {answerOpen && (
            <section className="mt-5 border-t border-line pt-5">
              <h3 className="font-semibold text-navy">Answer</h3>
              <Answer text={text.answer} code={text.code} />
            </section>
          )}
        </div>

        {isOpen && onFirst ? (
          <button
            type="button"
            className={`${BTN_PRIMARY} mt-6 w-full sm:w-auto`}
            onClick={() => {
              startPart(true)
              question.current?.focus({ preventScroll: true })
              scrollToTop()
            }}
          >
            {lang === 'hi' ? 'Agla question' : 'Next: the follow-up'}
          </button>
        ) : isOpen ? (
          <div className="mt-6">
            <p className="font-semibold text-navy">
              {withExamples
                ? 'Can you say this about your own project?'
                : hasFirst
                  ? 'Did you know both answers?'
                  : 'Did you know this?'}
            </p>
            <div className="mt-3 grid grid-cols-2 sm:flex gap-3">
              <button type="button" className={BTN_QUIET} onClick={() => mark('revise')}>
                Revise again
              </button>
              <button type="button" className={BTN_PRIMARY} onClick={() => mark('knew')}>
                {withExamples ? 'Yes, I can' : 'I knew it'}
              </button>
            </div>
          </div>
        ) : (
          <div className={`mt-6 grid sm:flex gap-3 ${text.hint ? 'grid-cols-2' : ''}`}>
            {text.hint && (
              <button
                type="button"
                className={BTN_QUIET}
                disabled={hintOpen}
                onClick={() => setHintOpen(true)}
              >
                Give me a hint
              </button>
            )}
            <button type="button" className={BTN_PRIMARY} onClick={() => setAnswerOpen(true)}>
              Show answer
            </button>
          </div>
        )}
      </div>

      <div className="mt-2 flex justify-between">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => go({ index: index - 1 })}
          className="min-h-11 px-2 text-sm font-semibold text-muted hover:text-navy disabled:invisible"
        >
          Previous
        </button>
        <button
          type="button"
          onClick={() => go({ index: index + 1 })}
          className="min-h-11 px-2 text-sm font-semibold text-muted hover:text-navy"
        >
          Skip
        </button>
      </div>

      <details className={`${CARD} group mt-2`}>
        <summary className="flex items-center justify-between gap-3 px-5 sm:px-8 min-h-14 cursor-pointer list-none font-semibold text-navy [&::-webkit-details-marker]:hidden">
          {sets.length > 1 ? 'Questions in this set' : 'All questions'}
          <Icon
            name="chevron_right"
            className="text-azure transition-transform group-open:rotate-90"
          />
        </summary>
        <div className="px-5 sm:px-8 pb-6">{grid}</div>
      </details>
    </div>
  )
}
