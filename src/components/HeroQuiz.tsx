'use client'

import { useState } from 'react'
import Link from 'next/link'
import { BTN_DARK, Icon } from '@/components/ui'

const QUESTIONS = [
  {
    topic: 'SQL: Aggregate functions',
    question: 'Table me 100 rows hain, aur 20 rows me phone NULL hai. COUNT(phone) kya dega?',
    options: ['100', '80', '20', 'NULL'],
    answer: 1,
    explanation:
      'COUNT(column) sirf NOT NULL values ginta hai, isliye 100 - 20 = 80. COUNT(*) saari 100 rows ginta.',
  },
  {
    topic: 'SQL: JOINs',
    question: 'Sirf woh rows chahiye jo DONO tables me match karein. Kaunsa JOIN?',
    options: ['LEFT JOIN', 'INNER JOIN', 'FULL OUTER JOIN', 'CROSS JOIN'],
    answer: 1,
    explanation:
      'INNER JOIN sirf matching rows deta hai. LEFT JOIN left table ki saari rows deta hai, match na ho to NULL.',
  },
  {
    topic: 'SQL: Window functions',
    question: 'Salaries 90000, 90000, 85000 hain. DENSE_RANK() kya dega?',
    options: ['1, 2, 3', '1, 1, 3', '1, 1, 2', '0, 0, 1'],
    answer: 2,
    explanation:
      'DENSE_RANK tie par same rank deta hai aur agla number skip nahi karta: 1, 1, 2. RANK() 1, 1, 3 deta.',
  },
]

/** What the question describes, drawn. Shown until the visitor answers. */
function QuestionPicture({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="flex items-center gap-4">
        <div aria-hidden="true" className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-1 flex-1">
          {Array.from({ length: 100 }, (_, i) => (
            <span
              key={i}
              className={`aspect-square rounded-[3px] ${
                i % 20 < 16 ? 'bg-sql' : 'border-[1.5px] border-line-strong'
              }`}
            />
          ))}
        </div>
        <p className="w-24 text-sm text-muted leading-snug">
          <strong className="text-sql">Blue</strong> rows me phone hai, khaali me NULL
        </p>
      </div>
    )
  }
  if (index === 1) {
    return (
      <div className="flex items-center justify-center gap-5">
        <svg viewBox="0 0 180 100" aria-hidden="true" className="h-24">
          <circle cx="62" cy="50" r="46" className="fill-sql" fillOpacity="0.2" />
          <circle cx="118" cy="50" r="46" className="fill-sql" fillOpacity="0.2" />
          <path d="M90 13.5a46 46 0 0 1 0 73 46 46 0 0 1 0-73" className="fill-brand" />
        </svg>
        <p className="w-28 text-sm text-muted leading-snug">
          Sirf <strong className="text-brand-ink">orange</strong> hissa chahiye
        </p>
      </div>
    )
  }
  return (
    <ul className="space-y-2 text-sm font-semibold tabular-nums">
      {[90000, 90000, 85000].map((salary, i) => (
        <li key={i} className="flex items-center gap-3">
          <span className="w-12">{salary}</span>
          <span className="flex-1">
            <span className="block h-6 rounded-md bg-sql" style={{ width: `${salary / 1000}%` }} />
          </span>
          <span className="w-6 text-center text-brand-ink">?</span>
        </li>
      ))}
    </ul>
  )
}

/** Three real questions a visitor can answer before signing up. */
export default function HeroQuiz() {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const q = QUESTIONS[index]
  const isLast = index === QUESTIONS.length - 1

  function optionStyle(i: number) {
    if (selected === null) return 'border-line-strong hover:border-navy hover:bg-ground'
    if (i === q.answer) return 'border-good bg-good-soft'
    if (i === selected) return 'border-bad bg-bad-soft'
    return 'border-line text-faint'
  }

  return (
    <div className="bg-white text-ink rounded-2xl shadow-lift p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4 text-sm">
        <p className="font-semibold text-muted">{q.topic}</p>
        <div className="flex gap-1.5" role="img" aria-label={`Question ${index + 1} of 3`}>
          {QUESTIONS.map((item, i) => (
            <span
              key={item.topic}
              className={`h-2 w-7 rounded-full ${i <= index ? 'bg-brand' : 'bg-line'}`}
            />
          ))}
        </div>
      </div>

      <h2 className="font-semibold text-lg leading-snug mt-3 sm:min-h-[3.5rem]">{q.question}</h2>

      <div className="grid grid-cols-2 gap-2.5 mt-4">
        {q.options.map((option, i) => (
          <button
            key={option}
            type="button"
            disabled={selected !== null}
            onClick={() => setSelected(i)}
            className={`min-h-13 rounded-xl border-2 px-3 py-2 text-left text-[15px] font-semibold flex items-center justify-between gap-2 transition-colors ${optionStyle(i)}`}
          >
            {option}
            {selected !== null && i === q.answer && (
              <Icon name="check_circle" className="text-[20px] text-good" />
            )}
          </button>
        ))}
      </div>

      <div role="status" className="mt-4 min-h-[9.5rem] flex flex-col justify-between gap-3">
        {selected === null ? (
          <div className="flex-1 flex flex-col justify-center">
            <QuestionPicture index={index} />
          </div>
        ) : (
          <>
            <p className="text-[15px] text-muted">
              <strong className={selected === q.answer ? 'text-good' : 'text-bad'}>
                {selected === q.answer ? 'Sahi jawab! ' : `Sahi jawab: ${q.options[q.answer]}. `}
              </strong>
              {q.explanation}
            </p>
            {isLast ? (
              <Link href="/login" className={BTN_DARK}>
                Join free and keep learning
              </Link>
            ) : (
              <button
                type="button"
                className={BTN_DARK}
                onClick={() => {
                  setIndex(index + 1)
                  setSelected(null)
                }}
              >
                Next question
              </button>
            )}
          </>
        )}
      </div>
    </div>
  )
}
