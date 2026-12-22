'use client'

import { useState } from 'react'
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

const PRIMARY =
  'bg-[#0051d5] text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-[#00236f] transition-colors'

export default function Practice({ questions }: { questions: Question[] }) {
  const [level, setLevel] = useState('All')
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [saveFailed, setSaveFailed] = useState(false)

  const list = level === 'All' ? questions : questions.filter((q) => q.difficulty === level)
  const current = list[index]

  function restart(nextLevel: string) {
    setLevel(nextLevel)
    setIndex(0)
    setSelected(null)
    setScore(0)
    setSaveFailed(false)
  }

  async function choose(letter: string) {
    if (selected) return
    const isCorrect = letter === current.correct_answer
    setSelected(letter)
    if (isCorrect) setScore((s) => s + 1)
    const { error } = await createClient()
      .from('mcq_answers')
      .upsert({
        mcq_id: current.id,
        selected: letter,
        is_correct: isCorrect,
        answered_at: new Date().toISOString(),
      })
    setSaveFailed(!!error)
  }

  function optionStyle(letter: string) {
    if (!selected) return 'border-[#e2e7ff] bg-white hover:border-[#0051d5]/40 hover:bg-[#f2f3ff]'
    if (letter === current.correct_answer) return 'border-[#004a31] bg-[#d8f3dc]'
    if (letter === selected) return 'border-[#ba1a1a] bg-[#ffdad6]'
    return 'border-[#e2e7ff] bg-white opacity-60'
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
            className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${
              l === level
                ? 'bg-[#00236f] text-white'
                : 'bg-white border border-[#e2e7ff] text-[#444651] hover:bg-[#f2f3ff]'
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      {current ? (
        <div className="bg-white rounded-xl border border-[#e2e7ff] shadow-sm p-5 md:p-6">
          <p className="text-xs text-[#757682]">
            Question {index + 1} of {list.length}
            {current.topic && ` · ${current.topic}`} · {current.difficulty}
          </p>
          <h2 className="text-[#131b2e] font-semibold text-base mt-2 whitespace-pre-line">
            {current.question}
          </h2>

          <div className="mt-4 space-y-2">
            {(['A', 'B', 'C', 'D'] as const).map((letter) => (
              <button
                key={letter}
                type="button"
                disabled={!!selected}
                onClick={() => choose(letter)}
                className={`w-full flex items-start gap-3 text-left text-sm text-[#131b2e] p-3 rounded-lg border-2 transition-colors ${optionStyle(letter)}`}
              >
                <span className="font-semibold">{letter}.</span>
                <span className="whitespace-pre-line">
                  {current[`option_${letter.toLowerCase()}` as keyof Question]}
                </span>
              </button>
            ))}
          </div>

          {selected && (
            <div role="status" className="mt-4 rounded-lg bg-[#f2f3ff] p-4 text-sm text-[#444651]">
              <p
                className={`font-semibold ${
                  selected === current.correct_answer ? 'text-[#004a31]' : 'text-[#ba1a1a]'
                }`}
              >
                {selected === current.correct_answer
                  ? 'Correct!'
                  : `Not quite. The answer is ${current.correct_answer}.`}
              </p>
              {current.explanation && (
                <p className="mt-1 whitespace-pre-line">{current.explanation}</p>
              )}
              {saveFailed && (
                <p className="mt-2 text-xs text-[#ba1a1a]">This answer was not saved.</p>
              )}
            </div>
          )}

          {selected && (
            <button
              type="button"
              className={`${PRIMARY} mt-4`}
              onClick={() => {
                setIndex(index + 1)
                setSelected(null)
                setSaveFailed(false)
              }}
            >
              {index + 1 < list.length ? 'Next question →' : 'See result →'}
            </button>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-[#e2e7ff] shadow-sm p-8 text-center">
          <p className="text-sm text-[#444651]">Your score</p>
          <p className="text-[#00236f] font-bold text-[40px]">
            {score}/{list.length}
          </p>
          <button type="button" className={`${PRIMARY} mt-4`} onClick={() => restart(level)}>
            Practice again
          </button>
        </div>
      )}
    </div>
  )
}
