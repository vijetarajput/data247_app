'use client'

import { useEffect, useMemo, useState } from 'react'

/* ---------- Types & data ---------- */

type Status = 'pending' | 'approved' | 'confirmed' | 'completed' | 'cancelled'
type Tab = 'all' | Status

type Booking = {
  id: string
  requested: string
  learner: { initials: string; name: string; shortName: string; email: string }
  tutor: { initials: string; name: string; shortName: string }
  duration: string
  durationLabel: string
  fee: string
  date: string
  dateFull: string
  time: string
  status: Status
  topic: string
}

const BOOKINGS: Booking[] = [
  {
    id: 'B001',
    requested: '2 days ago',
    learner: {
      initials: 'RS',
      name: 'Rahul Sharma',
      shortName: 'Rahul S.',
      email: 'rahul@email.com',
    },
    tutor: { initials: 'PS', name: 'Priya Sharma', shortName: 'Priya S.' },
    duration: '30 min',
    durationLabel: '30 Minutes',
    fee: '₹399',
    date: '15 Oct',
    dateFull: '15 Oct 2026',
    time: 'Evening (3-6)',
    status: 'pending',
    topic:
      'Need help with SQL window functions — ROW_NUMBER, RANK, DENSE_RANK for interview prep',
  },
  {
    id: 'B002',
    requested: '1 day ago',
    learner: {
      initials: 'AP',
      name: 'Anjali Patel',
      shortName: 'Anjali P.',
      email: 'anjali@email.com',
    },
    tutor: { initials: 'RM', name: 'Rohan Mehta', shortName: 'Rohan M.' },
    duration: '60 min',
    durationLabel: '60 Minutes',
    fee: '₹699',
    date: '18 Oct',
    dateFull: '18 Oct 2026',
    time: 'Morning (9-12)',
    status: 'approved',
    topic:
      'Python pandas data cleaning — handling nulls, duplicates and merging dataframes',
  },
  {
    id: 'B003',
    requested: '4 days ago',
    learner: {
      initials: 'MK',
      name: 'Mohammed Khan',
      shortName: 'Mohammed K.',
      email: 'mk@email.com',
    },
    tutor: { initials: 'AI', name: 'Ananya Iyer', shortName: 'Ananya I.' },
    duration: '30 min',
    durationLabel: '30 Minutes',
    fee: '₹399',
    date: '20 Oct',
    dateFull: '20 Oct 2026',
    time: 'Afternoon (12-3)',
    status: 'confirmed',
    topic: 'Power BI DAX formulas — CALCULATE, SUMX and time intelligence functions',
  },
]

const TABS: { value: Tab; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
]

const STATUS_LABEL: Record<Status, string> = {
  pending: 'Pending',
  approved: 'Approved',
  confirmed: 'Confirmed',
  completed: 'Completed',
  cancelled: 'Cancelled',
}

const STATUS_CLASS: Record<Status, string> = {
  pending:
    'bg-[#fff3e0]/10 text-[#e65100] text-xs font-semibold px-2 py-0.5 rounded-full border border-[#e65100]/20',
  approved:
    'bg-[#dae2fd]/10 text-[#90a8ff] text-xs font-semibold px-2 py-0.5 rounded-full border border-[#0051d5]/20',
  confirmed:
    'bg-[#27c38a]/10 text-[#27c38a] text-xs font-semibold px-2 py-0.5 rounded-full border border-[#27c38a]/20',
  completed:
    'bg-[#eaedff]/10 text-[#90a8ff] text-xs font-semibold px-2 py-0.5 rounded-full border border-[#0051d5]/20',
  cancelled:
    'bg-[#ef4444]/10 text-[#ef4444] text-xs font-semibold px-2 py-0.5 rounded-full border border-[#ef4444]/20',
}

const COLUMNS = ['Booking', 'Learner', 'Tutor', 'Session', 'Status', 'Actions']
const ROW_GRID = 'grid grid-cols-6 gap-4 px-5'

const HEADER_STATS: { key: 'pending' | 'confirmed' | 'completed'; label: string }[] = [
  { key: 'pending', label: 'Pending' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'completed', label: 'Completed' },
]

/* ---------- Components ---------- */

function Icon({ name, className = '' }: { name: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`material-symbols-outlined ${className}`}>
      {name}
    </span>
  )
}

function StatusBadge({ status }: { status: Status }) {
  return <span className={STATUS_CLASS[status]}>{STATUS_LABEL[status]}</span>
}

function BookingActions({
  booking,
  onView,
}: {
  booking: Booking
  onView: (booking: Booking) => void
}) {
  if (booking.status === 'pending') {
    return (
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="bg-[#27c38a]/20 text-[#27c38a] text-xs font-medium px-3 py-1 rounded-lg hover:bg-[#27c38a]/30 transition-colors"
        >
          Approve
        </button>
        <button
          type="button"
          className="bg-[#ef4444]/10 text-[#ef4444] text-xs font-medium px-3 py-1 rounded-lg hover:bg-[#ef4444]/20 transition-colors"
        >
          Reject
        </button>
      </div>
    )
  }

  if (booking.status === 'approved') {
    return (
      <button
        type="button"
        onClick={() => onView(booking)}
        className="border border-[#283044] text-[#444651] text-xs px-3 py-1 rounded-lg hover:border-[#0051d5] hover:text-[#0051d5] transition-colors"
      >
        View Details
      </button>
    )
  }

  if (booking.status === 'confirmed') {
    return (
      <button
        type="button"
        className="bg-[#0051d5]/20 text-[#90a8ff] text-xs font-medium px-3 py-1 rounded-lg hover:bg-[#0051d5]/30 transition-colors"
      >
        Mark Complete
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={() => onView(booking)}
      className="border border-[#283044] text-[#444651] text-xs px-3 py-1 rounded-lg hover:border-[#0051d5] hover:text-[#0051d5] transition-colors"
    >
      View Details
    </button>
  )
}

function BookingModal({
  booking,
  onClose,
}: {
  booking: Booking
  onClose: () => void
}) {
  const [meetLink, setMeetLink] = useState('')

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const rows = [
    { label: 'Booking ID:', value: `#${booking.id}` },
    { label: 'Learner:', value: booking.learner.name },
    { label: 'Tutor:', value: booking.tutor.name },
    { label: 'Duration:', value: booking.durationLabel },
    { label: 'Session Fee:', value: booking.fee },
    { label: 'Preferred Date:', value: booking.dateFull },
    { label: 'Preferred Time:', value: booking.time },
  ]

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        className="bg-[#1e2a3e] rounded-xl p-6 w-full max-w-lg border border-[#283044] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-5">
          <h2 id="booking-modal-title" className="text-white font-bold text-base">
            Booking Details
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="text-[#444651] hover:text-white cursor-pointer transition-colors"
          >
            <Icon name="close" className="text-[20px]" />
          </button>
        </div>

        <div className="space-y-3">
          {rows.map((row) => (
            <div key={row.label} className="flex justify-between gap-4">
              <span className="text-xs text-[#444651]">{row.label}</span>
              <span className="text-sm font-medium text-white text-right">{row.value}</span>
            </div>
          ))}
          <div className="flex justify-between items-center gap-4">
            <span className="text-xs text-[#444651]">Status:</span>
            <StatusBadge status={booking.status} />
          </div>
        </div>

        <p className="text-xs text-[#444651] mt-4 mb-1">Topic / Message:</p>
        <p className="bg-[#131b2e] rounded-lg p-3 text-sm text-[#90a8ff] leading-5">
          {booking.topic}
        </p>

        <div className="mt-4 border-t border-[#283044] pt-4">
          <label htmlFor="meet-link" className="block text-xs font-medium text-[#444651] mb-1">
            Add Google Meet Link
          </label>
          <input
            id="meet-link"
            type="url"
            value={meetLink}
            onChange={(e) => setMeetLink(e.target.value)}
            placeholder="https://meet.google.com/xxx-xxxx-xxx"
            className="w-full bg-[#131b2e] border border-[#283044] rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#0051d5] placeholder-[#444651]"
          />
          <button
            type="button"
            className="w-full bg-[#0051d5] text-white text-sm font-semibold py-2.5 rounded-lg mt-2 hover:bg-[#00236f] transition-colors"
          >
            Send Meet Link
          </button>
        </div>
      </div>
    </div>
  )
}

/* ---------- Page ---------- */

export default function AdminTutorBookingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('all')
  const [showModal, setShowModal] = useState(false)
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null)

  const visible = useMemo(
    () => BOOKINGS.filter((b) => activeTab === 'all' || b.status === activeTab),
    [activeTab]
  )

  const counts = useMemo(
    () => ({
      pending: BOOKINGS.filter((b) => b.status === 'pending').length,
      confirmed: BOOKINGS.filter((b) => b.status === 'confirmed').length,
      completed: BOOKINGS.filter((b) => b.status === 'completed').length,
    }),
    []
  )

  function openDetails(booking: Booking) {
    setSelectedBooking(booking)
    setShowModal(true)
  }

  function closeDetails() {
    setShowModal(false)
    setSelectedBooking(null)
  }

  return (
    <div className="p-6 md:p-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-white font-bold text-[28px]">Tutor Bookings</h1>
          <p className="text-[#444651] text-sm mt-1">Manage all tutor session requests</p>
        </div>
        <div className="flex gap-4">
          {HEADER_STATS.map((stat) => (
            <div key={stat.key} className="text-center">
              <p className="text-white font-bold text-lg">{counts[stat.key]}</p>
              <p className="text-[#444651] text-xs">{stat.label}</p>
            </div>
          ))}
        </div>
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
                ? 'bg-[#0051d5] text-white'
                : 'bg-transparent border border-[#283044] text-[#444651] hover:border-[#0051d5]/40'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-[#1e2a3e] rounded-xl border border-[#283044] overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[880px]">
            <div className={`${ROW_GRID} py-3 border-b border-[#283044] bg-[#131b2e]`}>
              {COLUMNS.map((column) => (
                <span
                  key={column}
                  className="text-[10px] font-semibold text-[#444651] uppercase tracking-wider"
                >
                  {column}
                </span>
              ))}
            </div>

            {visible.length > 0 ? (
              visible.map((booking) => (
                <div
                  key={booking.id}
                  className={`${ROW_GRID} py-4 border-b border-[#283044] last:border-b-0 hover:bg-[#131b2e]/50 transition-colors items-center`}
                >
                  <div>
                    <p className="text-white text-sm font-medium">#{booking.id}</p>
                    <p className="text-xs text-[#444651] mt-0.5">{booking.requested}</p>
                  </div>

                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-7 h-7 shrink-0 rounded-lg bg-[#dae2fd] text-[#00236f] font-bold text-xs flex items-center justify-center">
                      {booking.learner.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm text-white truncate">{booking.learner.shortName}</p>
                      <p className="text-xs text-[#444651] truncate">{booking.learner.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-7 h-7 shrink-0 rounded-lg bg-[#d8f3dc] text-[#004a31] font-bold text-xs flex items-center justify-center">
                      {booking.tutor.initials}
                    </div>
                    <p className="text-sm text-white truncate">{booking.tutor.shortName}</p>
                  </div>

                  <div>
                    <p className="text-sm text-white">{booking.duration}</p>
                    <p className="text-xs text-[#444651] mt-0.5">
                      {booking.fee} • {booking.date}
                    </p>
                  </div>

                  <div>
                    <StatusBadge status={booking.status} />
                  </div>

                  <BookingActions booking={booking} onView={openDetails} />
                </div>
              ))
            ) : (
              <div className="py-16 text-center flex flex-col items-center">
                <Icon name="event_note" className="text-[#283044] text-[48px]" />
                <p className="text-[#444651] font-semibold text-base mt-3">No bookings yet</p>
                <p className="text-xs text-[#444651] mt-1">
                  Tutor session requests will appear here
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {showModal && selectedBooking && (
        <BookingModal booking={selectedBooking} onClose={closeDetails} />
      )}
    </div>
  )
}
