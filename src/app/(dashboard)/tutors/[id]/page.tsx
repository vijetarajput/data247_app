'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

/* ---------- Data (hardcoded placeholder profile) ---------- */

const DURATIONS = [
  { value: '30', label: '30 Minutes', description: 'Deep dive session', price: '₹399' },
  { value: '60', label: '60 Minutes', description: 'Comprehensive session', price: '₹699' },
]

const STATS = [
  { value: '6', label: 'Years Exp.' },
  { value: '47', label: 'Sessions' },
  { value: '100%', label: 'Completion' },
]

const SPECIALIZATIONS = [
  'SQL Analytics',
  'Power BI & DAX',
  'Excel Dashboards',
  'Python Basics',
  'Interview Preparation',
  'Resume Review',
]

const HELP_ITEMS = [
  {
    title: 'SQL Query Writing',
    body: 'From basic SELECT to complex window functions and CTEs',
  },
  {
    title: 'Power BI Dashboards',
    body: 'DAX formulas, data modeling, and interactive report building',
  },
  {
    title: 'Interview Preparation',
    body: 'Mock interviews, common questions, and answer frameworks',
  },
  {
    title: 'Resume Review',
    body: 'ATS-optimised resume feedback for Data Analyst roles',
  },
]

const EXPERIENCE = [
  { company: 'Infosys', role: 'Senior Data Analyst • 2021–Present' },
  { company: 'Wipro', role: 'Data Analyst • 2018–2021' },
]

const REVIEWS = [
  {
    initials: 'RS',
    name: 'Rahul S.',
    date: '2 weeks ago',
    rating: '4.9',
    text: 'Priya helped me crack my SQL interview at Accenture. Her explanations are very clear and she gives real examples from her work experience.',
  },
  {
    initials: 'AP',
    name: 'Anjali P.',
    date: '1 month ago',
    rating: '4.9',
    text: 'Excellent session! She reviewed my resume and helped me optimize it for ATS. Got 3 interview calls within a week.',
  },
]

const CARD = 'bg-white rounded-xl p-6 border border-[#e2e7ff] shadow-sm'

/* ---------- Components ---------- */

function Icon({
  name,
  className = '',
  filled = false,
}: {
  name: string
  className?: string
  filled?: boolean
}) {
  return (
    <span
      aria-hidden="true"
      className={`material-symbols-outlined ${
        filled ? "[font-variation-settings:'FILL'_1]" : ''
      } ${className}`}
    >
      {name}
    </span>
  )
}

function Stars({ size, className = '' }: { size: string; className?: string }) {
  return (
    <span className={`flex ${className}`} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Icon key={i} name="star" filled className={`text-[#f59e0b] ${size}`} />
      ))}
    </span>
  )
}

/* ---------- Page ---------- */

export default function TutorProfilePage() {
  const router = useRouter()
  const [duration, setDuration] = useState('30')
  const [message, setMessage] = useState('')

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-8">
      <button
        type="button"
        onClick={() => router.back()}
        className="mb-6 flex items-center gap-2 text-[#444651] text-sm hover:text-[#00236f] cursor-pointer transition-colors w-fit"
      >
        <Icon name="arrow_back" className="text-[18px]" />
        Back to Tutors
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white rounded-xl p-6 border border-[#e2e7ff] shadow-sm text-center">
            <div className="w-20 h-20 rounded-xl bg-[#dae2fd] flex items-center justify-center font-bold text-2xl text-[#00236f] mx-auto">
              PS
            </div>
            <h1 className="text-[#00236f] font-bold text-xl mt-3">Priya Sharma</h1>
            <p className="text-[#444651] text-sm mt-1">
              Senior Data Analyst • 6 years experience
            </p>
            <span className="inline-flex items-center gap-1.5 bg-[#d8f3dc] text-[#004a31] text-xs font-semibold px-3 py-1 rounded-full mt-2">
              <Icon name="circle" filled className="text-[10px]" />
              Available for Booking
            </span>

            <div className="flex items-center justify-center gap-1 mt-3">
              <Stars size="text-[16px]" />
              <span className="text-sm font-bold text-[#131b2e]">4.9</span>
              <span className="text-xs text-[#757682]">(12 reviews)</span>
            </div>

            <div className="border-t border-[#e2e7ff] my-4" />

            <div className="grid grid-cols-3 gap-2 text-center">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="text-[#00236f] font-bold text-lg">{stat.value}</p>
                  <p className="text-[#757682] text-[10px] mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 border border-[#e2e7ff] shadow-sm">
            <h2 className="text-[#00236f] font-semibold text-base mb-4">Book a Session</h2>

            <div role="radiogroup" aria-label="Session duration" className="space-y-2">
              {DURATIONS.map((option) => {
                const selected = duration === option.value
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setDuration(option.value)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg border-2 cursor-pointer transition-all text-left ${
                      selected
                        ? 'border-[#0051d5] bg-[#eaedff]'
                        : 'border-[#e2e7ff] bg-white hover:border-[#0051d5]/40'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#131b2e]">{option.label}</p>
                      <p className="text-xs text-[#444651]">{option.description}</p>
                    </div>
                    <span className="text-[#00236f] font-bold text-base">{option.price}</span>
                  </button>
                )
              })}
            </div>

            <div className="mt-4">
              <label
                htmlFor="session-message"
                className="block text-xs font-medium text-[#131b2e] mb-1"
              >
                What do you need help with?
              </label>
              <textarea
                id="session-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="e.g. I need help with SQL window functions and interview preparation..."
                className="w-full border border-[#c5c5d3] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#0051d5] focus:ring-1 focus:ring-[#0051d5] resize-none h-24 placeholder-[#757682]"
              />
            </div>

            <button
              type="button"
              className="w-full mt-4 bg-[#00236f] text-white font-semibold text-sm py-3 rounded-lg hover:bg-[#1e3a8a] transition-colors flex items-center justify-center gap-2"
            >
              <Icon name="calendar_today" className="text-[16px]" />
              Request Session
            </button>
            <p className="text-xs text-[#757682] text-center mt-2">
              Tutor will confirm within 24 hours
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-2 space-y-5">
          <section className={CARD}>
            <h2 className="text-[#00236f] font-semibold text-base mb-3">About</h2>
            <p className="text-sm text-[#444651] leading-6">
              Priya is a Senior Data Analyst with 6 years of experience at leading Indian
              companies. She specializes in SQL analytics, Power BI dashboards, and preparing
              freshers for Data Analyst interviews. She has helped 47 learners land their first
              data jobs.
            </p>
          </section>

          <section className={CARD}>
            <h2 className="text-[#00236f] font-semibold text-base mb-3">Specializations</h2>
            <div className="flex flex-wrap gap-2">
              {SPECIALIZATIONS.map((spec) => (
                <span
                  key={spec}
                  className="bg-[#eaedff] text-[#00236f] text-sm px-3 py-1.5 rounded-full font-medium"
                >
                  {spec}
                </span>
              ))}
            </div>
          </section>

          <section className={CARD}>
            <h2 className="text-[#00236f] font-semibold text-base mb-3">What I Can Help With</h2>
            <ul className="space-y-3">
              {HELP_ITEMS.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <Icon
                    name="check_circle"
                    filled
                    className="text-[#004a31] text-[18px] shrink-0"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#131b2e]">{item.title}</p>
                    <p className="text-xs text-[#444651] mt-0.5">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className={CARD}>
            <h2 className="text-[#00236f] font-semibold text-base mb-3">Experience</h2>
            <ul className="space-y-4">
              {EXPERIENCE.map((job) => (
                <li key={job.company} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#eaedff] flex items-center justify-center shrink-0">
                    <Icon name="business" className="text-[#0051d5] text-[18px]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#131b2e]">{job.company}</p>
                    <p className="text-xs text-[#444651] mt-0.5">{job.role}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className={CARD}>
            <h2 className="text-[#00236f] font-semibold text-base mb-4">Reviews</h2>
            <div className="space-y-4">
              {REVIEWS.map((review) => (
                <div
                  key={review.name}
                  className="border-b border-[#e2e7ff] pb-4 last:border-0 last:pb-0"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[#dae2fd] text-[#00236f] text-xs font-bold flex items-center justify-center">
                        {review.initials}
                      </div>
                      <span className="text-sm font-medium text-[#131b2e]">{review.name}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Stars size="text-[14px]" className="gap-0.5" />
                      <span className="text-xs font-semibold text-[#131b2e]">
                        {review.rating}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-[#757682] mt-0.5">{review.date}</p>
                  <p className="text-sm text-[#444651] mt-2 leading-5">{review.text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
