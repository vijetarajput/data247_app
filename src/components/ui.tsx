import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Module } from '@/lib/modules'

export function Icon({ name, className = '' }: { name: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`material-symbols-outlined ${className}`}>
      {name}
    </span>
  )
}

export function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-6">
      <h1 className="text-[#00236f] font-bold text-[28px]">{title}</h1>
      <p className="text-[#444651] text-sm mt-1">{subtitle}</p>
    </div>
  )
}

export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 text-sm font-medium text-[#0051d5] hover:text-[#00236f] mb-4"
    >
      <Icon name="arrow_back" className="text-[18px]" />
      {children}
    </Link>
  )
}

export function ModuleIcon({ module }: { module: Module }) {
  return (
    <div
      className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center ${module.iconBg}`}
    >
      <Icon name={module.icon} className={module.iconColor} />
    </div>
  )
}

export function ModuleCard({
  module,
  href,
  status,
}: {
  module: Module
  href: string
  status: ReactNode
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-4 bg-white rounded-xl p-5 border border-[#e2e7ff] shadow-sm hover:shadow-md hover:border-[#0051d5]/30 transition-all"
    >
      <ModuleIcon module={module} />
      <div className="min-w-0 flex-1">
        <h2 className="text-[#00236f] font-semibold text-base">{module.name}</h2>
        <p className="text-xs text-[#444651] mt-0.5">{module.tagline}</p>
        <div className="text-xs font-medium text-[#0051d5] mt-2">{status}</div>
      </div>
      <Icon name="chevron_right" className="text-[#757682]" />
    </Link>
  )
}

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
    <div className="bg-white rounded-xl p-8 border border-[#e2e7ff] text-center flex flex-col items-center">
      <Icon name={icon} className="text-[#90a8ff] text-[40px]" />
      <p className="text-[#131b2e] text-sm font-semibold mt-2">{title}</p>
      <div className="text-sm text-[#444651] mt-1 max-w-md">{children}</div>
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
