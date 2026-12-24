import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Module } from '@/lib/modules'

/* ---------- Shared styles ---------- */

const BTN =
  'inline-flex items-center justify-center gap-2 rounded-lg px-5 min-h-11 py-2 text-[15px] font-semibold whitespace-nowrap transition-colors disabled:opacity-50 disabled:cursor-not-allowed'

export const BTN_PRIMARY = `${BTN} bg-azure text-white hover:bg-azure-dark active:bg-navy`
export const BTN_QUIET = `${BTN} bg-white text-ink border border-line-strong hover:bg-ground active:bg-line`
/** For navy and blue sections. */
export const BTN_ON_DARK = `${BTN} min-h-12 px-6 bg-white text-navy hover:bg-azure-soft active:bg-haze`
export const BTN_DONE = `${BTN} bg-azure-soft text-azure`
export const BTN_DANGER = `${BTN} bg-bad text-white hover:opacity-90`
export const CARD = 'bg-white rounded-xl border border-line'
export const TEXT_LINK = 'font-semibold text-azure hover:underline underline-offset-4'

/* ---------- Basics ---------- */

export function Icon({ name, className = '' }: { name: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`material-symbols-outlined ${className}`}>
      {name}
    </span>
  )
}

export function Logo({ onDark = false, className = '' }: { onDark?: boolean; className?: string }) {
  return (
    <span
      className={`font-extrabold text-xl tracking-tight ${onDark ? 'text-white' : 'text-navy'} ${className}`}
    >
      DATA<span className={onDark ? 'text-haze' : 'text-azure'}>247</span>
    </span>
  )
}

/** Keeps every learner page on the same width and spacing. */
/**
 * For Page: fills the screen between the learner bars, so a `scroll-box` inside can scroll by itself.
 * On phones the bars are 3.5rem and 4rem. On very short screens the page scrolls too.
 */
export const FIT_SCREEN =
  'flex flex-col h-[calc(100dvh-7.5rem-env(safe-area-inset-bottom))] lg:h-dvh min-h-[28rem] -mb-8 lg:mb-0 pt-3! pb-2! lg:pt-6! lg:pb-6!'

export function Page({
  children,
  narrow = false,
  className = '',
}: {
  children: ReactNode
  narrow?: boolean
  className?: string
}) {
  return (
    <div
      className={`mx-auto px-4 sm:px-6 lg:px-10 py-6 lg:py-10 ${narrow ? 'max-w-3xl' : 'max-w-6xl'} ${className}`}
    >
      {children}
    </div>
  )
}

export function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-6 lg:mb-8">
      <h1 className="font-semibold text-[26px] lg:text-[30px] leading-tight tracking-tight text-navy">
        {title}
      </h1>
      <p className="text-muted mt-2">{subtitle}</p>
    </div>
  )
}

export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 min-h-10 text-sm font-semibold text-muted hover:text-navy mb-2"
    >
      <Icon name="arrow_back" className="text-[20px]" />
      {children}
    </Link>
  )
}

/* ---------- Progress ---------- */

export function ProgressBar({
  value,
  total,
  label,
  className = '',
}: {
  value: number
  total: number
  label: string
  className?: string
}) {
  const percent = total > 0 ? Math.round((value / total) * 100) : 0
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={value}
      className={`h-1.5 rounded-full bg-line overflow-hidden ${className}`}
    >
      <div
        className="h-full rounded-full bg-azure transition-transform"
        style={{ transform: `translateX(${percent - 100}%)` }}
      />
    </div>
  )
}

export function ProgressRing({
  value,
  total,
  children,
  className = 'w-32 h-32',
}: {
  value: number
  total: number
  children: ReactNode
  className?: string
}) {
  const percent = total > 0 ? (value / total) * 100 : 0
  return (
    <div className={`relative shrink-0 ${className}`}>
      <svg viewBox="0 0 120 120" aria-hidden="true" className="w-full h-full -rotate-90">
        <circle cx="60" cy="60" r="52" fill="none" strokeWidth="8" className="stroke-line" />
        {percent > 0 && (
          <circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray={`${percent} 100`}
            className="stroke-azure"
          />
        )}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {children}
      </div>
    </div>
  )
}

/* ---------- Modules ---------- */

export function ModuleIcon({ module }: { module: Module }) {
  return (
    <span className="w-12 h-12 shrink-0 rounded-lg bg-azure-soft flex items-center justify-center">
      <Icon name={module.icon} className="text-azure" />
    </span>
  )
}

export function ModuleCard({
  module,
  href,
  status,
  progress,
}: {
  module: Module
  href: string
  status: ReactNode
  progress?: { done: number; total: number }
}) {
  return (
    <Link
      href={href}
      className={`${CARD} group p-6 flex flex-col hover:border-azure transition-colors`}
    >
      <div className="flex items-start gap-4">
        <ModuleIcon module={module} />
        <div className="min-w-0">
          <h2 className="font-semibold text-lg text-navy">{module.name}</h2>
          <p className="text-[15px] text-muted mt-0.5">{module.tagline}</p>
        </div>
      </div>
      <div className="mt-auto pt-6">
        {progress && progress.total > 0 && (
          <ProgressBar
            value={progress.done}
            total={progress.total}
            label={`${module.name} notes completed`}
            className="mb-3"
          />
        )}
        <div className="flex items-center justify-between gap-3 text-sm font-medium text-muted">
          <div>{status}</div>
          <span className="inline-flex items-center gap-1 font-semibold text-azure">
            Open
            <Icon name="chevron_right" className="text-[20px]" />
          </span>
        </div>
      </div>
    </Link>
  )
}

/** Title block at the top of a module's own pages. */
export function ModuleHeader({
  module,
  title,
  subtitle,
  children,
}: {
  module: Module
  title: string
  subtitle: string
  children?: ReactNode
}) {
  return (
    <header className={`${CARD} p-6 mb-5`}>
      <div className="flex items-start gap-4">
        <ModuleIcon module={module} />
        <div className="min-w-0">
          <h1 className="font-semibold text-2xl lg:text-[28px] leading-tight tracking-tight text-navy">
            {title}
          </h1>
          <p className="text-muted mt-1">{subtitle}</p>
        </div>
      </div>
      {children}
    </header>
  )
}

/* ---------- Empty and error states ---------- */

export function EmptyState({
  icon,
  title,
  children,
}: {
  icon: string
  title: string
  children: ReactNode
}) {
  return (
    <div className={`${CARD} px-6 py-12 text-center flex flex-col items-center`}>
      <span className="w-12 h-12 rounded-lg bg-azure-soft flex items-center justify-center">
        <Icon name={icon} className="text-azure text-[28px]" />
      </span>
      <p className="font-semibold text-lg text-navy mt-4">{title}</p>
      <div className="text-muted mt-1 max-w-md">{children}</div>
    </div>
  )
}

export function LoadError() {
  return (
    <EmptyState icon="cloud_off" title="We could not load this page">
      Please refresh and try again.
    </EmptyState>
  )
}
