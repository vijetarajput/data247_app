'use client'

import { useEffect, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

const ADMIN_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL?.trim().toLowerCase()
const LOGIN_PATH = '/admin/login'

const NAV_ITEMS = [
  { icon: 'space_dashboard', label: 'Dashboard', href: '/admin/dashboard' },
  { icon: 'school', label: 'Courses', href: '/admin/courses' },
  { icon: 'people', label: 'Learners', href: '/admin/learners' },
  { icon: 'folder_open', label: 'Content Library', href: '/admin/content' },
  { icon: 'event_note', label: 'Tutor Bookings', href: '/admin/tutor-bookings' },
  { icon: 'settings', label: 'Settings', href: '/admin/settings' },
]

function Icon({ name, className = '' }: { name: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`material-symbols-outlined ${className}`}>
      {name}
    </span>
  )
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [isChecking, setIsChecking] = useState(true)

  const isLoginPage = pathname === LOGIN_PATH

  // Protect every /admin route except the login page itself.
  useEffect(() => {
    if (isLoginPage) return

    let cancelled = false
    setIsChecking(true)

    async function checkAccess() {
      try {
        const supabase = createClient()
        const { data } = await supabase.auth.getUser()
        const userEmail = data.user?.email?.toLowerCase()

        if (!data.user || !ADMIN_EMAIL || userEmail !== ADMIN_EMAIL) {
          router.replace(LOGIN_PATH)
          return
        }

        if (!cancelled) setIsChecking(false)
      } catch {
        router.replace(LOGIN_PATH)
      }
    }

    checkAccess()
    return () => {
      cancelled = true
    }
  }, [isLoginPage, pathname, router])

  async function handleSignOut() {
    try {
      const supabase = createClient()
      await supabase.auth.signOut()
    } finally {
      router.push(LOGIN_PATH)
    }
  }

  // The login page renders on its own, without the sidebar or the access check.
  if (isLoginPage) return <>{children}</>

  if (isChecking) {
    return (
      <div className="h-screen bg-[#131b2e] flex items-center justify-center">
        <span
          role="status"
          aria-label="Loading"
          className="animate-spin border-2 border-[#0051d5] border-t-transparent rounded-full w-6 h-6"
        />
      </div>
    )
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#131b2e]">
      <aside className="w-64 shrink-0 bg-[#131b2e] border-r border-[#283044] flex flex-col h-full">
        <div className="p-5 border-b border-[#283044]">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-lg bg-[#0051d5] flex items-center justify-center">
              <span className="text-white font-bold">D</span>
            </div>
            <span className="text-white font-bold ml-2">DATA247</span>
          </div>
          <p className="text-[#444651] text-xs mt-0.5">Admin Panel</p>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1" aria-label="Admin">
          <p className="text-[10px] font-semibold text-[#444651] uppercase tracking-wider px-3 mb-2">
            Navigation
          </p>
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer transition-all ${
                  active
                    ? 'bg-[#1e2a3e] text-white'
                    : 'text-[#444651] hover:bg-[#1e2a3e] hover:text-[#90a8ff]'
                }`}
              >
                <Icon name={item.icon} className="text-[22px]" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="p-3 border-t border-[#283044]">
          <button
            type="button"
            onClick={handleSignOut}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#444651] hover:text-[#ef4444] hover:bg-[#1e2a3e] cursor-pointer transition-all w-full"
          >
            <Icon name="logout" className="text-[18px]" />
            Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto min-w-0">{children}</main>
    </div>
  )
}
