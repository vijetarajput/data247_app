'use client'

import { useState, type FormEvent } from 'react'

/* ---------- Types ---------- */

type ToggleItem = {
  key: string
  title: string
  description: string
}

type PriceCard = {
  key: string
  title: string
  original: string
  current: string
  freeUntil: string
}

const PLATFORM_TOGGLES: ToggleItem[] = [
  {
    key: 'registrations',
    title: 'New Learner Registrations',
    description: 'Allow new users to sign up',
  },
  {
    key: 'tutorApplications',
    title: 'Tutor Applications',
    description: 'Accept new tutor registrations',
  },
  {
    key: 'dataScience',
    title: 'Data Science Course',
    description: 'Show Data Science track to learners',
  },
  {
    key: 'maintenance',
    title: 'Maintenance Mode',
    description: 'Show maintenance page to all visitors',
  },
  {
    key: 'freeAccess',
    title: 'Free Access Period',
    description: 'Keep all courses free (launch offer)',
  },
]

const NOTIFICATION_TOGGLES: ToggleItem[] = [
  {
    key: 'signup',
    title: 'New Learner Signup',
    description: 'Get notified when a new learner registers',
  },
  {
    key: 'tutorApply',
    title: 'New Tutor Application',
    description: 'Get notified when a tutor applies',
  },
  {
    key: 'booking',
    title: 'New Booking Request',
    description: 'Get notified when a session is booked',
  },
  {
    key: 'lowContent',
    title: 'Low Content Warning',
    description: 'Alert when a module has fewer than 5 notes',
  },
]

const CARD = 'bg-[#1e2a3e] rounded-xl p-6 border border-[#283044]'
const INPUT =
  'w-full bg-[#131b2e] border border-[#283044] rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#0051d5]'
const PRICE_INPUT =
  'w-20 bg-[#1e2a3e] border border-[#283044] rounded px-2 py-1 text-sm text-white text-right focus:outline-none focus:border-[#0051d5]'
const DATE_INPUT =
  'w-full bg-[#1e2a3e] border border-[#283044] rounded px-2 py-1 text-sm text-white focus:outline-none focus:border-[#0051d5]'
const SAVE_BTN =
  'bg-[#0051d5] text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-[#00236f] transition-colors'

/* ---------- Components ---------- */

function Icon({ name, className = '' }: { name: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`material-symbols-outlined ${className}`}>
      {name}
    </span>
  )
}

function SectionHeader({
  icon,
  title,
  danger = false,
}: {
  icon: string
  title: string
  danger?: boolean
}) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <Icon name={icon} className={`${danger ? 'text-[#ef4444]' : 'text-[#0051d5]'} text-[22px]`} />
      <h2 className={`${danger ? 'text-[#ef4444]' : 'text-white'} font-semibold text-base`}>
        {title}
      </h2>
    </div>
  )
}

function Field({
  id,
  label,
  value,
  onChange,
  disabled,
}: {
  id: string
  label: string
  value: string
  onChange?: (value: string) => void
  disabled?: boolean
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium text-[#444651] mb-1">
        {label}
      </label>
      <input
        id={id}
        type="text"
        value={value}
        disabled={disabled}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        className={
          disabled
            ? `${INPUT} bg-[#131b2e]/50 text-[#444651] cursor-not-allowed`
            : INPUT
        }
      />
    </div>
  )
}

function Toggle({
  on,
  onToggle,
  label,
}: {
  on: boolean
  onToggle: () => void
  label: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onToggle}
      className={`w-10 h-5 rounded-full cursor-pointer transition-colors relative shrink-0 ${
        on ? 'bg-[#0051d5]' : 'bg-[#283044]'
      }`}
    >
      <span
        className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-all ${
          on ? 'right-0.5' : 'left-0.5'
        }`}
      />
    </button>
  )
}

function ToggleRows({
  items,
  values,
  onToggle,
}: {
  items: ToggleItem[]
  values: Record<string, boolean>
  onToggle: (key: string) => void
}) {
  return (
    <div className="space-y-4 mt-4">
      {items.map((item) => (
        <div
          key={item.key}
          className="flex items-center justify-between py-3 border-b border-[#283044] last:border-0 gap-4"
        >
          <div>
            <p className="text-sm font-medium text-white">{item.title}</p>
            <p className="text-xs text-[#444651] mt-0.5">{item.description}</p>
          </div>
          <Toggle on={values[item.key]} onToggle={() => onToggle(item.key)} label={item.title} />
        </div>
      ))}
    </div>
  )
}

/* ---------- Page ---------- */

export default function AdminSettingsPage() {
  const [platformName, setPlatformName] = useState('DATA247')
  const [platformUrl, setPlatformUrl] = useState('https://data247.co.in')

  const [platformToggles, setPlatformToggles] = useState<Record<string, boolean>>({
    registrations: true,
    tutorApplications: true,
    dataScience: false,
    maintenance: false,
    freeAccess: true,
  })

  const [pricing, setPricing] = useState<PriceCard[]>([
    { key: 'da', title: 'Data Analytics', original: '999', current: '0', freeUntil: '' },
    { key: 'ds', title: 'Data Science', original: '999', current: '0', freeUntil: '' },
    { key: 'combo', title: 'Combo Bundle', original: '1599', current: '0', freeUntil: '' },
  ])

  const [notifications, setNotifications] = useState<Record<string, boolean>>({
    signup: true,
    tutorApply: true,
    booking: true,
    lowContent: false,
  })

  function flipPlatform(key: string) {
    setPlatformToggles((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  function flipNotification(key: string) {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  function updatePrice(key: string, field: 'original' | 'current' | 'freeUntil', value: string) {
    setPricing((prev) => prev.map((card) => (card.key === key ? { ...card, [field]: value } : card)))
  }

  function handleProfileSave(e: FormEvent) {
    e.preventDefault()
  }

  function handlePricingSave(e: FormEvent) {
    e.preventDefault()
  }

  return (
    <div className="p-6 md:p-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-white font-bold text-[28px]">Settings</h1>
        <p className="text-[#444651] text-sm mt-1">Manage platform configuration</p>
      </div>

      <div className="space-y-6">
        {/* Admin profile */}
        <section className={CARD}>
          <SectionHeader icon="manage_accounts" title="Admin Profile" />
          <form onSubmit={handleProfileSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field
                id="platform-name"
                label="Platform Name"
                value={platformName}
                onChange={setPlatformName}
              />
              <Field
                id="admin-email"
                label="Admin Email"
                value="data247official@gmail.com"
                disabled
              />
            </div>
            <Field
              id="platform-url"
              label="Platform URL"
              value={platformUrl}
              onChange={setPlatformUrl}
            />
            <button type="submit" className={`${SAVE_BTN} mt-2`}>
              Save Changes
            </button>
          </form>
        </section>

        {/* Platform settings */}
        <section className={CARD}>
          <SectionHeader icon="tune" title="Platform Settings" />
          <ToggleRows
            items={PLATFORM_TOGGLES}
            values={platformToggles}
            onToggle={flipPlatform}
          />
        </section>

        {/* Pricing */}
        <section className={CARD}>
          <SectionHeader icon="payments" title="Pricing Settings" />
          <form onSubmit={handlePricingSave}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              {pricing.map((card) => (
                <div
                  key={card.key}
                  className="bg-[#131b2e] rounded-xl p-4 border border-[#283044]"
                >
                  <p className="text-white font-semibold text-sm mb-3">{card.title}</p>
                  <div className="flex justify-between items-center mb-2 gap-2">
                    <label htmlFor={`${card.key}-original`} className="text-xs text-[#444651]">
                      Original Price:
                    </label>
                    <input
                      id={`${card.key}-original`}
                      type="text"
                      inputMode="numeric"
                      value={card.original}
                      onChange={(e) => updatePrice(card.key, 'original', e.target.value)}
                      className={PRICE_INPUT}
                    />
                  </div>
                  <div className="flex justify-between items-center gap-2">
                    <label htmlFor={`${card.key}-current`} className="text-xs text-[#444651]">
                      Current Price:
                    </label>
                    <input
                      id={`${card.key}-current`}
                      type="text"
                      inputMode="numeric"
                      value={card.current}
                      onChange={(e) => updatePrice(card.key, 'current', e.target.value)}
                      className={PRICE_INPUT}
                    />
                  </div>
                  <label
                    htmlFor={`${card.key}-until`}
                    className="block text-xs text-[#444651] mt-3 mb-1"
                  >
                    Free until:
                  </label>
                  <input
                    id={`${card.key}-until`}
                    type="date"
                    value={card.freeUntil}
                    onChange={(e) => updatePrice(card.key, 'freeUntil', e.target.value)}
                    className={DATE_INPUT}
                  />
                </div>
              ))}
            </div>
            <button type="submit" className={`${SAVE_BTN} mt-4`}>
              Update Pricing
            </button>
          </form>
        </section>

        {/* Notifications */}
        <section className={CARD}>
          <SectionHeader icon="notifications" title="Notifications" />
          <ToggleRows
            items={NOTIFICATION_TOGGLES}
            values={notifications}
            onToggle={flipNotification}
          />
        </section>

        {/* Danger zone */}
        <section className="bg-[#1e2a3e] rounded-xl p-6 border border-[#ef4444]/30">
          <SectionHeader icon="warning" title="Danger Zone" danger />
          <div className="space-y-3 mt-4">
            <div className="flex items-center justify-between p-4 bg-[#131b2e] rounded-xl border border-[#ef4444]/10 gap-4">
              <div>
                <p className="text-sm font-medium text-white">Clear All MCQ Attempts</p>
                <p className="text-xs text-[#444651] mt-0.5">
                  Delete all learner practice data — cannot be undone
                </p>
              </div>
              <button
                type="button"
                className="shrink-0 border border-[#ef4444]/30 text-[#ef4444] text-xs font-medium px-4 py-2 rounded-lg hover:bg-[#ef4444]/10 transition-colors"
              >
                Clear Data
              </button>
            </div>
            <div className="flex items-center justify-between p-4 bg-[#131b2e] rounded-xl border border-[#ef4444]/10 gap-4">
              <div>
                <p className="text-sm font-medium text-white">Reset Platform</p>
                <p className="text-xs text-[#444651] mt-0.5">
                  Remove all content, learners and settings — full reset
                </p>
              </div>
              <button
                type="button"
                className="shrink-0 border border-[#ef4444]/30 text-[#ef4444] text-xs font-medium px-4 py-2 rounded-lg hover:bg-[#ef4444]/10 transition-colors"
              >
                Reset Platform
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
