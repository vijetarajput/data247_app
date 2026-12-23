'use client'

import { useState } from 'react'
import Link from 'next/link'
import { BTN_PRIMARY, Icon } from '@/components/ui'

const QUESTIONS = [
  {
    topic: 'SQL: Aggregate functions',
    question:
      'A table has 100 rows, and phone is NULL in 20 of them. What does COUNT(phone) return?',
    options: ['100', '80', '20', 'NULL'],
    answer: 1,
    explanation:
      'COUNT(column) counts only the values that are not NULL, so 100 - 20 = 80. COUNT(*) would count all 100 rows.',
  },
  {
    topic: 'SQL: JOINs',
    question: 'You need only the rows that match in both tables. Which JOIN do you use?',
    options: ['LEFT JOIN', 'INNER JOIN', 'FULL OUTER JOIN', 'CROSS JOIN'],
    answer: 1,
    explanation:
      'INNER JOIN returns only matching rows. LEFT JOIN returns every row of the left table, with NULL where nothing matches.',
  },
  {
    topic: 'SQL: Window functions',
    question: 'The salaries are 90000, 90000 and 85000. What does DENSE_RANK() return?',
    options: ['1, 2, 3', '1, 1, 3', '1, 1, 2', '0, 0, 1'],
    answer: 2,
    explanation:
      'DENSE_RANK gives ties the same rank and does not skip the next number: 1, 1, 2. RANK() would give 1, 1, 3.',
  },
]

type Sample = { caption: string; head: string[]; rows: string[][] }

/** Sample rows for each question, shown until the visitor answers. */
const SAMPLES: Sample[] = [
  {
    caption: 'customers (3 of 100 rows)',
    head: ['id', 'name', 'phone'],
    rows: [
      ['1', 'Riya', '98xxx xxx01'],
      ['2', 'Karan', 'NULL'],
      ['3', 'Meera', '98xxx xxx03'],
    ],
  },
  {
    caption: 'customers and orders',
    head: ['customers.id', 'orders.customer_id', 'match'],
    rows: [
      ['1', '1', 'yes'],
      ['2', '', 'no'],
      ['', '7', 'no'],
    ],
  },
  {
    caption: 'employees',
    head: ['name', 'salary', 'dense_rank'],
    rows: [
      ['Riya', '90000', '?'],
      ['Karan', '90000', '?'],
      ['Meera', '85000', '?'],
    ],
  },
]

function SampleTable({ sample }: { sample: Sample }) {
  return (
    <table className="w-full text-left text-[13px] sm:text-sm">
      <caption className="text-left text-sm text-faint pb-2">{sample.caption}</caption>
      <thead>
        <tr className="bg-azure-soft text-navy">
          {sample.head.map((h) => (
            <th key={h} scope="col" className="font-semibold px-3 py-1.5">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sample.rows.map((row, i) => (
          <tr key={i} className="border-b border-line">
            {row.map((cell, j) => (
              <td
                key={j}
                className={`px-3 py-1.5 tabular-nums ${cell === 'NULL' ? 'text-faint' : ''}`}
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** Three real questions a visitor can answer before signing up. */
export default function HeroQuiz() {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const q = QUESTIONS[index]
  const isLast = index === QUESTIONS.length - 1

  function optionStyle(i: number) {
    if (selected === null)
      return 'border-line-strong hover:border-navy hover:bg-ground active:bg-azure-soft'
    if (i === q.answer) return 'border-azure bg-azure-soft'
    if (i === selected) return 'border-bad bg-bad-soft'
    return 'border-line text-faint'
  }

  return (
    <div className="bg-white text-ink rounded-xl shadow-xl shadow-navy-deep/20 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4 text-sm">
        <p className="font-semibold text-muted">{q.topic}</p>
        <div className="flex gap-1.5" role="img" aria-label={`Question ${index + 1} of 3`}>
          {QUESTIONS.map((item, i) => (
            <span
              key={item.topic}
              className={`h-2 w-7 rounded-full ${i <= index ? 'bg-azure' : 'bg-line'}`}
            />
          ))}
        </div>
      </div>

      <h2 className="font-semibold text-lg leading-snug mt-3 sm:min-h-[3.5rem]">{q.question}</h2>

      <div className="grid grid-cols-2 gap-3 mt-4">
        {q.options.map((option, i) => (
          <button
            key={option}
            type="button"
            disabled={selected !== null}
            onClick={() => setSelected(i)}
            className={`min-h-13 rounded-lg border px-3 py-2 text-left text-[15px] font-semibold flex items-center justify-between gap-2 transition-colors ${optionStyle(i)}`}
          >
            {option}
            {selected !== null && i === q.answer && (
              <Icon name="check_circle" className="text-[20px] text-azure" />
            )}
          </button>
        ))}
      </div>

      <div role="status" className="mt-4 min-h-[9.5rem] flex flex-col justify-between gap-3">
        {selected === null ? (
          <SampleTable sample={SAMPLES[index]} />
        ) : (
          <>
            <p className="text-[15px] text-muted">
              <strong className={selected === q.answer ? 'text-azure' : 'text-bad'}>
                {selected === q.answer ? 'Correct! ' : `The answer is ${q.options[q.answer]}. `}
              </strong>
              {q.explanation}
            </p>
            {isLast ? (
              <Link href="/login" className={BTN_PRIMARY}>
                Join free and keep learning
              </Link>
            ) : (
              <button
                type="button"
                className={BTN_PRIMARY}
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
