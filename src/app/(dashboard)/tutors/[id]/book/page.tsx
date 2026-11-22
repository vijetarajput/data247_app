'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'

/* ---------- Data (hardcoded placeholder tutor) ---------- */

const DURATIONS = [
  { value: '30', label: '30 Minutes', price: '₹399', description: 'Focused doubt-clearing session' },
  { value: '60', label: '60 Minutes', price: '₹699', description: 'In-depth learning session' },
]

const TIME_SLOTS = ['Morning (9-12)', 'Afternoon (12-3)', 'Evening (3-6)', 'Night (6-9)']

/* ---------- Components ---------- */

function Icon({ name, className = '' }: { name: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`material-symbols-outlined ${className}`}>
      {name}
    </span>
  )
}

// Local (not UTC) date as YYYY-MM-DD, as required by <input type="date" min>.
function todayString() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

/* ---------- Page ---------- */

export default function BookSessionPage() {
  const router = useRouter()
  const [duration, setDuration] = useState('30')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [message, setMessage] = useState('')
  const [minDate, setMinDate] = useState('')

  // Computed after mount to avoid a server/client hydration mismatch around midnight.
  useEffect(() => {
    setMinDate(todayString())
  }, [])

  const selected = DURATIONS.find((d) => d.value === duration) ?? DURATIONS[0]

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // Booking submission is not wired up yet.
  }

  return (
    <div className="max-w-2xl mx-auto p-6 md:p-8">
      <button
        type="button"
        onClick={() => router.back()}
        className="mb-6 flex items-center gap-2 text-[#444651] text-sm hover:text-[#00236f] cursor-pointer transition-colors w-fit"
      >
        <Icon name="arrow_back" className="text-[18px]" />
        Back to Tutor Profile
      </button>

      <div className="mb-6">
        <h1 className="text-[#00236f] font-bold text-[28px]">Request a Session</h1>
        <p className="text-[#444651] text-sm mt-1">
          Fill in the details and your tutor will confirm within 24 hours
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl p-6 border border-[#e2e7ff] shadow-sm space-y-6"
      >
        {/* Tutor summary */}
        <div className="flex items-center gap-4 pb-5 border-b border-[#e2e7ff]">
          <div className="w-12 h-12 shrink-0 rounded-xl bg-[#dae2fd] text-[#00236f] font-bold text-lg flex items-center justify-center">
            PS
          </div>
          <div>
            <p className="text-[#00236f] font-semibold text-base">Priya Sharma</p>
            <p className="text-xs text-[#444651] mt-0.5">Senior Data Analyst • SQL &amp; Power BI</p>
          </div>
          <span className="bg-[#d8f3dc] text-[#004a31] text-xs font-semibold px-2 py-0.5 rounded-full ml-auto whitespace-nowrap">
            DATA247 Verified
          </span>
        </div>

        {/* Duration */}
        <div className="space-y-2">
          <p id="duration-label" className="text-sm font-semibold text-[#131b2e]">
            Session Duration
          </p>
          <div
            role="radiogroup"
            aria-labelledby="duration-label"
            className="grid grid-cols-2 gap-3"
          >
            {DURATIONS.map((option) => {
              const isSelected = duration === option.value
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setDuration(option.value)}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all text-left ${
                    isSelected
                      ? 'border-[#0051d5] bg-[#eaedff]'
                      : 'border-[#e2e7ff] bg-white hover:border-[#0051d5]/40'
                  }`}
                >
                  <p className="text-sm font-bold text-[#131b2e]">{option.label}</p>
                  <p className="text-[#00236f] font-semibold text-lg mt-1">{option.price}</p>
                  <p className="text-xs text-[#444651] mt-1">{option.description}</p>
                </button>
              )
            })}
          </div>
        </div>

        {/* Date */}
        <div className="space-y-2">
          <label htmlFor="session-date" className="block text-sm font-semibold text-[#131b2e]">
            Preferred Date
          </label>
          <p className="text-xs text-[#757682]">The tutor will confirm availability</p>
          <input
            id="session-date"
            type="date"
            value={date}
            min={minDate}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border border-[#c5c5d3] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#0051d5] focus:ring-1 focus:ring-[#0051d5]"
          />
        </div>

        {/* Time */}
        <div className="space-y-2">
          <p id="time-label" className="text-sm font-semibold text-[#131b2e]">
            Preferred Time
          </p>
          <div
            role="radiogroup"
            aria-labelledby="time-label"
            className="flex flex-wrap gap-2"
          >
            {TIME_SLOTS.map((slot) => {
              const isSelected = time === slot
              return (
                <button
                  key={slot}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setTime(slot)}
                  className={`text-xs px-3 py-1.5 rounded-full border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-[#00236f] text-white border-[#00236f]'
                      : 'bg-white text-[#444651] border-[#e2e7ff] hover:border-[#0051d5]/40'
                  }`}
                >
                  {slot}
                </button>
              )
            })}
          </div>
        </div>

        {/* Message */}
        <div className="space-y-2">
          <label htmlFor="session-message" className="block text-sm font-semibold text-[#131b2e]">
            What do you need help with?
          </label>
          <p className="text-xs text-[#757682]">Be specific so the tutor can prepare</p>
          <textarea
            id="session-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="e.g. I'm preparing for a Data Analyst interview next week and need help with SQL window functions — ROW_NUMBER, RANK, DENSE_RANK. I also want to practice 2-3 common interview questions."
            className="w-full border border-[#c5c5d3] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#0051d5] focus:ring-1 focus:ring-[#0051d5] resize-none h-28 placeholder-[#757682]"
          />
        </div>

        {/* Summary */}
        <div className="bg-[#f2f3ff] rounded-xl p-4 space-y-2">
          <h2 className="text-sm font-semibold text-[#131b2e] mb-3">Session Summary</h2>
          <div className="flex justify-between text-sm">
            <span className="text-[#444651]">Tutor:</span>
            <span className="font-medium text-[#131b2e]">Priya Sharma</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[#444651]">Duration:</span>
            <span className="font-medium text-[#131b2e]">{selected.label}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[#444651]">Session Fee:</span>
            <span className="font-bold text-[#00236f]">{selected.price}</span>
          </div>
          <div className="border-t border-[#c5c5d3] my-2" />
          <div className="flex justify-between">
            <span className="text-xs text-[#757682] italic">Payment:</span>
            <span className="text-xs text-[#757682] italic">After tutor confirms</span>
          </div>
        </div>

        <div>
          <button
            type="submit"
            className="w-full bg-[#00236f] text-white font-semibold text-sm py-3 rounded-lg hover:bg-[#1e3a8a] transition-colors flex items-center justify-center gap-2"
          >
            <Icon name="send" className="text-[16px]" />
            Send Booking Request
          </button>
          <p className="text-center text-xs text-[#757682] mt-2">
            <Icon name="info" className="text-[14px] align-middle mr-1" />
            No payment now — pay only after tutor confirms your session
          </p>
        </div>
      </form>
    </div>
  )
}
