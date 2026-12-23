'use client'

import { useState } from 'react'
import Link from 'next/link'
import { BTN_PRIMARY, BTN_QUIET, CARD, Icon, ProgressBar, ProgressRing } from '@/components/ui'
import { createClient } from '@/lib/supabase/client'

export type Question = {
  id: string
  topic: string
  difficulty: string
  question: string
  option_a: string
  option_b: string
  option_c: string
  option_d: string
  correct_answer: string
  explanation: string
}

const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced']

export default function Practice({
  questions,
  moduleSlug,
}: {
  questions: Question[]
  moduleSlug: string
}) {
  const [level, setLevel] = useState('All')
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [toRevise, setToRevise] = useState<string[]>([])
  const [saveFailed, setSaveFailed] = useState(false)

  const list = level === 'All' ? questions : questions.filter((q) => q.difficulty === level)
  const current = list[index]

  function restart(nextLevel: string) {
    setLevel(nextLevel)
    setIndex(0)
    setSelected(null)
    setScore(0)
    setToRevise([])
    setSaveFailed(false)
  }

  async function choose(letter: string) {
    if (selected) return
    const isCorrect = letter === current.correct_answer
    setSelected(letter)
    if (isCorrect) setScore((s) => s + 1)
    else if (current.topic) setToRevise((t) => [...new Set([...t, current.topic])])
    const { error } = await createClient().from('mcq_answers').upsert({
      mcq_id: current.id,
      selected: letter,
      is_correct: isCorrect,
      answered_at: new Date().toISOString(),
    })
    setSaveFailed(!!error)
  }

  function optionStyle(letter: string) {
    if (!selected) return 'border-line-strong bg-white hover:border-navy hover:bg-ground'
    if (letter === current.correct_answer) return 'border-azure bg-azure-soft'
    if (letter === selected) return 'border-bad bg-bad-soft'
    return 'border-line bg-white text-faint'
  }

  function letterStyle(letter: string) {
    if (selected && letter === current.correct_answer) return 'bg-azure text-white'
    if (selected === letter) return 'bg-bad text-white'
    return 'bg-ground text-navy'
  }

  return (
    <div>
      <div role="group" aria-label="Level" className="flex flex-wrap gap-2 mb-5">
        {LEVELS.filter((l) => l === 'All' || questions.some((q) => q.difficulty === l)).map((l) => (
          <button
            key={l}
            type="button"
            aria-pressed={l === level}
            onClick={() => restart(l)}
            className={`text-sm font-semibold px-3 sm:px-4 min-h-10 rounded-lg transition-colors ${
              l === level
                ? 'bg-navy text-white'
                : 'bg-white text-muted border border-line hover:text-navy'
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      {current ? (
        <div className={`${CARD} p-5 sm:p-8`}>
          <div className="flex items-center justify-between gap-4 text-sm font-semibold text-muted">
            <p>
              Question {index + 1} of {list.length}
            </p>
            <p className="tabular-nums">{score} correct</p>
          </div>
          <ProgressBar
            value={index + (selected ? 1 : 0)}
            total={list.length}
            label="Questions answered"
            className="mt-3"
          />

          <p className="mt-6 flex flex-wrap gap-x-3 text-sm font-semibold text-muted">
            {current.topic && <span className="text-azure">{current.topic}</span>}
            {current.difficulty}
          </p>
          <h2 className="font-semibold text-xl leading-snug mt-2 whitespace-pre-line">
            {current.question}
          </h2>

          <div className="mt-6 space-y-3">
            {(['A', 'B', 'C', 'D'] as const).map((letter) => (
              <button
                key={letter}
                type="button"
                disabled={!!selected}
                onClick={() => choose(letter)}
                className={`w-full flex items-center gap-4 text-left p-3 rounded-lg border transition-colors ${optionStyle(letter)}`}
              >
                <span
                  className={`w-9 h-9 shrink-0 rounded-md flex items-center justify-center font-semibold ${letterStyle(letter)}`}
                >
                  {letter}
                </span>
                <span className="min-w-0 break-words whitespace-pre-line">
                  {current[`option_${letter.toLowerCase()}` as keyof Question]}
                </span>
              </button>
            ))}
          </div>

          {selected && (
            <div
              role="status"
              className={`mt-5 rounded-lg p-5 ${
                selected === current.correct_answer ? 'bg-azure-soft' : 'bg-bad-soft'
              }`}
            >
              <p
                className={`font-semibold text-lg flex items-center gap-2 ${
                  selected === current.correct_answer ? 'text-azure' : 'text-bad'
                }`}
              >
                <Icon
                  name={selected === current.correct_answer ? 'check_circle' : 'close'}
                  className="text-[22px]"
                />
                {selected === current.correct_answer
                  ? 'Correct!'
                  : `Not quite. The answer is ${current.correct_answer}.`}
              </p>
              {current.explanation && (
                <p className="mt-2 whitespace-pre-line">{current.explanation}</p>
              )}
              {saveFailed && (
                <p className="mt-2 text-sm font-semibold text-bad">This answer was not saved.</p>
              )}
            </div>
          )}

          {selected && (
            <button
              type="button"
              className={`${BTN_PRIMARY} mt-5 w-full sm:w-auto`}
              onClick={() => {
                setIndex(index + 1)
                setSelected(null)
                setSaveFailed(false)
              }}
            >
              {index + 1 < list.length ? 'Next question' : 'See result'}
            </button>
          )}
        </div>
      ) : (
        <div className={`${CARD} p-6 sm:p-10 flex flex-col items-center text-center`}>
          <ProgressRing value={score} total={list.length} className="w-44 h-44">
            <span className="font-semibold text-4xl text-navy">
              {score}/{list.length}
            </span>
            <span className="text-muted">correct</span>
          </ProgressRing>
          {toRevise.length > 0 ? (
            <>
              <h2 className="font-semibold text-xl text-navy mt-6">Revise these topics</h2>
              <ul className="mt-3 flex flex-wrap justify-center gap-2">
                {toRevise.map((topic) => (
                  <li key={topic} className="rounded-lg bg-azure-soft px-3 py-1.5 font-semibold">
                    {topic}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            score === list.length && (
              <h2 className="font-semibold text-xl text-navy mt-6">All answers correct</h2>
            )
          )}
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button type="button" className={BTN_PRIMARY} onClick={() => restart(level)}>
              Practice again
            </button>
            <Link href={`/notes/${moduleSlug}`} className={BTN_QUIET}>
              Open notes
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
