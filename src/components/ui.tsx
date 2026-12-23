import Link from 'next/link'
import type { ReactNode } from 'react'
import { CoverArt } from '@/components/cover-art'
import type { Module } from '@/lib/modules'

/* ---------- Shared styles ---------- */

const BTN =
  'inline-flex items-center justify-center gap-2 rounded-xl px-5 min-h-12 py-2.5 text-[15px] font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed'

export const BTN_PRIMARY = `${BTN} bg-brand text-navy-deep hover:bg-brand-hover`
export const BTN_DARK = `${BTN} bg-navy text-white hover:bg-navy-soft`
export const BTN_QUIET = `${BTN} bg-white text-ink border border-line-strong hover:bg-ground`
export const BTN_DONE = `${BTN} bg-good-soft text-good`
export const CARD = 'bg-white rounded-2xl shadow-card'
export const TEXT_LINK = 'font-semibold text-azure hover:underline underline-offset-4'

/* ---------- Basics ---------- */

export function Icon({ name, className = '' }: { name: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`material-symbols-outlined ${className}`}>
      {name}
    </span>
  )
}

/** The wordmark from the DATA247 logo. */
export function Logo({ onDark = false, className = '' }: { onDark?: boolean; className?: string }) {
  return (
    <span
      className={`font-display font-extrabold text-xl tracking-tight ${
        onDark ? 'text-white' : 'text-navy'
      } ${className}`}
    >
      DATA<span className={onDark ? 'text-brand' : 'text-brand-ink'}>247</span>
    </span>
  )
}

/** Keeps every learner page on the same width and spacing. */
export function Page({ children, narrow = false }: { children: ReactNode; narrow?: boolean }) {
  return (
    <div
      className={`mx-auto px-4 sm:px-6 lg:px-10 py-6 lg:py-10 ${narrow ? 'max-w-3xl' : 'max-w-6xl'}`}
    >
      {children}
    </div>
  )
}

export function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-6 lg:mb-8">
      <h1 className="font-display font-extrabold text-[28px] lg:text-[34px] leading-tight tracking-tight text-navy">
        {title}
      </h1>
      <p className="text-muted mt-1.5">{subtitle}</p>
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
      className={`h-2 rounded-full bg-line overflow-hidden ${className}`}
    >
      <div
        className="h-full rounded-full bg-brand transition-[width] duration-500"
        style={{ width: `${percent}%` }}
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
        <circle cx="60" cy="60" r="52" fill="none" strokeWidth="12" className="stroke-line" />
        {percent > 0 && (
          <circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            strokeWidth="12"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray={`${percent} 100`}
            className="stroke-brand"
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
      className="group flex flex-col rounded-2xl overflow-hidden bg-white shadow-card hover:shadow-lift hover:-translate-y-0.5 transition duration-200"
    >
      <div className={`h-36 sm:h-40 overflow-hidden flex justify-center ${module.cover}`}>
        <CoverArt
          slug={module.slug}
          className="w-[270px] h-auto self-start shrink-0 group-hover:-translate-y-1 transition-transform duration-300"
        />
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h2 className="font-display font-bold text-xl text-navy">{module.name}</h2>
        <p className="text-sm text-muted mt-1">{module.tagline}</p>
        <div className="mt-auto pt-4">
          {progress && progress.done > 0 && (
            <ProgressBar
              value={progress.done}
              total={progress.total}
              label={`${module.name} notes completed`}
              className="mb-3"
            />
          )}
          <div className="flex items-center justify-between gap-3 text-sm font-semibold text-ink">
            <div>{status}</div>
            <Icon
              name="arrow_forward"
              className="text-[20px] text-brand-ink group-hover:translate-x-1 transition-transform"
            />
          </div>
        </div>
      </div>
    </Link>
  )
}

/** Coloured banner at the top of a module's own pages. */
export function ModuleBanner({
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
    <header
      className={`relative overflow-hidden rounded-2xl mb-6 ${module.cover} ${module.coverText}`}
    >
      <CoverArt
        slug={module.slug}
        className="hidden sm:block absolute right-6 top-6 w-[270px] h-auto"
      />
      <div className="relative p-6 sm:p-8 sm:pr-[320px] sm:min-h-44 flex flex-col justify-center">
        <h1 className="font-display font-extrabold text-[28px] sm:text-[34px] leading-tight tracking-tight">
          {title}
        </h1>
        <p className="mt-1.5">{subtitle}</p>
        {children}
      </div>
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
      <span className="w-14 h-14 rounded-2xl bg-brand-soft flex items-center justify-center">
        <Icon name={icon} className="text-brand-ink text-[28px]" />
      </span>
      <p className="font-display font-bold text-lg text-navy mt-4">{title}</p>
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
