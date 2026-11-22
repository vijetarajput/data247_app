'use client'

import { useState, type ReactNode } from 'react'
import Link from 'next/link'

/* ---------- Types & data ---------- */

type Status = 'pending' | 'approved' | 'confirmed' | 'completed'
type Tab = 'all' | 'pending' | 'confirmed' | 'completed'

type Booking = {
  id: string
  requested: string
  status: Status
  tutor: string
  initials: string
  headline: string
  topic: string
  duration: string
  fee: string
  date: string
  time: string
}

// Sample data for UI preview only.
const BOOKINGS: Booking[] = [
  {
    id: 'B001',
    requested: 'Requested 2 days ago',
    status: 'pending',
    tutor: 'Priya Sharma',
    initials: 'PS',
    headline: 'Senior Data Analyst • 6 years experience',
    topic: 'Need help with SQL window functions — ROW_NUMBER, RANK, DENSE_RANK for interview prep',
    duration: '30 Minutes',
    fee: '₹399',
    date: '15 Oct 2026',
    time: 'Evening (3-6)',
  },
  {
    id: 'B002',
    requested: 'Requested 1 day ago',
    status: 'approved',
    tutor: 'Rohan Mehta',
    initials: 'RM',
    headline: 'Data Scientist • ML Engineer • 5 years',
    topic: 'Python pandas data cleaning — handling nulls, duplicates and merging dataframes',
    duration: '30 Minutes',
    fee: '₹349',
    date: '18 Oct 2026',
    time: 'Morning (9-12)',
  },
  {
    id: 'B003',
    requested: 'Requested 4 days ago',
    status: 'confirmed',
    tutor: 'Ananya Iyer',
    initials: 'AI',
    headline: 'Business Analyst • BI Specialist • 7 years',
    topic: 'Power BI DAX formulas — CALCULATE, SUMX and time intelligence functions',
    duration: '30 Minutes',
    fee: '₹449',
    date: '20 Oct 2026',
    time: 'Afternoon (12-3)',
  },
]

const TABS: { value: Tab; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'completed', label: 'Completed' },
]

const STATUS_BADGE: Record<Status, { label: string; className: string }> = {
  pending: { label: 'Pending', className: 'bg-[#fff3e0] text-[#e65100]' },
  approved: { label: 'Approved', className: 'bg-[#dae2fd] text-[#0051d5]' },
  confirmed: { label: 'Confirmed', className: 'bg-[#d8f3dc] text-[#004a31]' },
  completed: { label: 'Completed', className: 'bg-[#eaedff] text-[#444651]' },
}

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

function Info({ icon, text }: { icon: string; text: string }) {
  return (
    <span className="flex items-center gap-1 text-xs text-[#757682]">
      <Icon name={icon} className="text-[14px]" />
      {text}
    </span>
  )
}

function ActionBar({ status }: { status: Status }) {
  switch (status) {
    case 'pending':
      return (
        <>
          <p className="text-xs text-[#757682]">Waiting for tutor confirmation...</p>
          <button
            type="button"
            className="border border-[#ba1a1a] text-[#ba1a1a] text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-[#ffdad6] transition-colors"
          >
            Cancel Request
          </button>
        </>
      )
    case 'approved':
      return (
        <>
          <p className="text-xs text-[#004a31] font-medium flex items-center gap-1">
            <Icon name="check_circle" filled className="text-[14px]" />
            Tutor approved! Complete payment to confirm.
          </p>
          <button
            type="button"
            className="bg-[#0051d5] text-white text-xs font-semibold px-4 py-1.5 rounded-lg hover:bg-[#00236f] transition-colors whitespace-nowrap"
          >
            Pay Now →
          </button>
        </>
      )
    case 'confirmed':
      return (
        <>
          <div className="flex items-center gap-2">
            <Icon name="videocam" className="text-[#004a31] text-[16px]" />
            <span className="text-xs text-[#004a31] font-medium">Google Meet link ready</span>
          </div>
          <button
            type="button"
            className="bg-[#004a31] text-white text-xs font-semibold px-4 py-1.5 rounded-lg hover:bg-[#002113] transition-colors whitespace-nowrap"
          >
            Join Session →
          </button>
        </>
      )
    case 'completed':
      return (
        <>
          <p className="text-xs text-[#757682]">Session completed</p>
          <button
            type="button"
            className="border border-[#0051d5] text-[#0051d5] text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-[#eaedff] transition-colors whitespace-nowrap"
          >
            Leave a Review
          </button>
        </>
      )
  }
}

function BookingCard({ booking }: { booking: Booking }) {
  const badge = STATUS_BADGE[booking.status]

  return (
    <article className="bg-white rounded-xl border border-[#e2e7ff] shadow-sm overflow-hidden">
      <div className="px-5 py-3 border-b border-[#e2e7ff] flex items-center justify-between gap-2">
        <div className="flex flex-wrap items-center">
          <span className="text-xs font-medium text-[#757682]">Booking #{booking.id}</span>
          <span className="text-xs text-[#757682] ml-3">{booking.requested}</span>
        </div>
        <span
          className={`text-xs font-semibold px-2 py-0.5 rounded-full whitespace-nowrap ${badge.className}`}
        >
          {badge.label}
        </span>
      </div>

      <div className="p-5 flex items-start gap-4">
        <div className="w-11 h-11 shrink-0 rounded-xl bg-[#dae2fd] text-[#00236f] font-bold flex items-center justify-center">
          {booking.initials}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[#00236f] font-semibold text-sm">{booking.tutor}</p>
          <p className="text-xs text-[#444651] mt-0.5">{booking.headline}</p>
          <div className="mt-2 flex items-start gap-1.5">
            <Icon name="chat_bubble_outline" className="text-[#757682] text-[14px] shrink-0 mt-0.5" />
            <p className="text-xs text-[#444651] line-clamp-2">{booking.topic}</p>
          </div>
          <div className="mt-3 flex flex-wrap gap-3">
            <Info icon="schedule" text={booking.duration} />
            <Info icon="payments" text={booking.fee} />
            <Info icon="calendar_today" text={booking.date} />
            <Info icon="access_time" text={booking.time} />
          </div>
        </div>
      </div>

      <div className="px-5 py-3 border-t border-[#e2e7ff] bg-[#faf8ff] flex items-center justify-between gap-3">
        <ActionBar status={booking.status} />
      </div>
    </article>
  )
}

function EmptyState({ children }: { children?: ReactNode }) {
  return (
    <div className="bg-white rounded-xl p-12 border border-[#e2e7ff] text-center flex flex-col items-center">
      <Icon name="calendar_today" className="text-[#c5c5d3] text-[48px]" />
      <p className="text-[#444651] font-semibold text-base mt-3">No bookings yet</p>
      <p className="text-xs text-[#757682] mt-1">
        Book a session with a verified tutor to get started
      </p>
      {children}
    </div>
  )
}

/* ---------- Page ---------- */

export default function BookingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('all')

  // "Approved" requests (awaiting payment) only appear under "All".
  const visible = BOOKINGS.filter((b) => activeTab === 'all' || b.status === activeTab)

  return (
    <div className="p-6 md:p-8 max-w-4xl">
      <div className="mb-6">
        <h1 className="text-[#00236f] font-bold text-[28px]">My Bookings</h1>
        <p className="text-[#444651] text-sm mt-1">Track and manage your tutor sessions</p>
      </div>

      <div role="tablist" aria-label="Booking status" className="flex flex-wrap gap-2 mb-6">
        {TABS.map((tab) => (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`text-xs font-medium px-4 py-1.5 rounded-full cursor-pointer transition-all ${
              activeTab === tab.value
                ? 'bg-[#00236f] text-white'
                : 'bg-white border border-[#e2e7ff] text-[#444651] hover:border-[#0051d5]/40'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {visible.length > 0 ? (
        <div className="space-y-4">
          {visible.map((booking) => (
            <BookingCard key={booking.id} booking={booking} />
          ))}
        </div>
      ) : (
        <EmptyState>
          <Link
            href="/tutors"
            className="bg-[#00236f] text-white text-sm font-semibold px-5 py-2.5 rounded-lg mt-4 hover:bg-[#1e3a8a] transition-colors"
          >
            Find a Tutor →
          </Link>
        </EmptyState>
      )}
    </div>
  )
}
