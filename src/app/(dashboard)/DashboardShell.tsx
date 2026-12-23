'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icon, Logo } from '@/components/ui'

/* ---------- Data ---------- */

const NAV_ITEMS = [
  { icon: 'space_dashboard', label: 'Dashboard', short: 'Home', href: '/dashboard' },
  { icon: 'menu_book', label: 'Notes', short: 'Notes', href: '/notes' },
  { icon: 'quiz', label: 'MCQ Practice', short: 'MCQs', href: '/mcq' },
  { icon: 'play_circle', label: 'Video Lectures', short: 'Videos', href: '/videos' },
]

const BOTTOM_ITEMS = [
  { icon: 'help_outline', label: 'Help & Support', href: '/help' },
  { icon: 'settings', label: 'Settings', href: '/settings' },
]

const ADMIN_ITEM = { icon: 'layers', label: 'Manage content', href: '/admin' }

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

/* ---------- Components ---------- */

function SideLink({
  icon,
  label,
  href,
  pathname,
}: {
  icon: string
  label: string
  href: string
  pathname: string
}) {
  const active = isActive(pathname, href)
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={`flex items-center gap-3 px-3.5 min-h-11 rounded-lg text-[15px] font-medium transition-colors ${
        active
          ? 'bg-azure-soft text-azure font-semibold'
          : 'text-muted hover:bg-ground hover:text-navy'
      }`}
    >
      <Icon name={icon} className="text-[22px]" />
      {label}
    </Link>
  )
}

function Avatar({ name }: { name: string }) {
  return (
    <span className="w-9 h-9 shrink-0 rounded-full bg-azure-soft text-azure font-semibold flex items-center justify-center">
      {name.charAt(0).toUpperCase()}
    </span>
  )
}

/* ---------- Shell ---------- */

/** Sidebar on large screens; top bar and tabs on phones. */
export default function DashboardShell({
  displayName,
  isAdmin,
  children,
}: {
  displayName: string
  isAdmin: boolean
  children: ReactNode
}) {
  const pathname = usePathname()

  return (
    <div className="min-h-dvh lg:pl-64">
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 bg-white border-r border-line flex-col">
        <Link href="/dashboard" className="px-6 h-20 flex items-center">
          <Logo className="text-[22px]" />
        </Link>
        <nav aria-label="Main" className="flex-1 overflow-y-auto px-3 space-y-1">
          {NAV_ITEMS.map((item) => (
            <SideLink key={item.href} {...item} pathname={pathname} />
          ))}
        </nav>
        <div className="p-3 space-y-1">
          {isAdmin && <SideLink {...ADMIN_ITEM} pathname={pathname} />}
          {BOTTOM_ITEMS.map((item) => (
            <SideLink key={item.href} {...item} pathname={pathname} />
          ))}
          <div className="flex items-center gap-3 px-3 pt-4 pb-2 mt-2 border-t border-line">
            <Avatar name={displayName} />
            <span className="font-semibold truncate">{displayName}</span>
          </div>
        </div>
      </aside>

      <header className="lg:hidden sticky top-0 z-40 h-14 bg-white border-b border-line px-4 flex items-center justify-between">
        <Link href="/dashboard">
          <Logo />
        </Link>
        <div className="flex items-center gap-1">
          {isAdmin && (
            <Link
              href={ADMIN_ITEM.href}
              aria-label={ADMIN_ITEM.label}
              className="w-11 h-11 flex items-center justify-center text-muted hover:text-navy"
            >
              <Icon name={ADMIN_ITEM.icon} />
            </Link>
          )}
          <Link
            href="/help"
            aria-label="Help & Support"
            className="w-11 h-11 flex items-center justify-center text-muted hover:text-navy"
          >
            <Icon name="help_outline" />
          </Link>
          <Link
            href="/settings"
            aria-label="Settings"
            className="w-11 h-11 flex items-center justify-center"
          >
            <Avatar name={displayName} />
          </Link>
        </div>
      </header>

      <main className="pb-24 lg:pb-0">{children}</main>

      <nav
        aria-label="Main"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-line grid grid-cols-4 pb-[env(safe-area-inset-bottom)]"
      >
        {NAV_ITEMS.map((item) => {
          const active = isActive(pathname, item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={`h-16 flex flex-col items-center justify-center gap-0.5 text-[13px] font-semibold ${
                active ? 'text-azure' : 'text-faint'
              }`}
            >
              <Icon name={item.icon} />
              {item.short}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
