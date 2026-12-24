'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const TABS = [
  { label: 'Dashboard', href: '/admin' },
  { label: 'Users', href: '/admin/users' },
  { label: 'MCQs', href: '/admin/mcqs' },
  { label: 'Videos', href: '/admin/videos' },
  { label: 'Notes', href: '/admin/notes' },
]

export default function AdminTabs() {
  const pathname = usePathname()
  return (
    <nav aria-label="Admin" className="bg-white border-b border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 flex gap-3 sm:gap-6 overflow-x-auto">
        {TABS.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={pathname === tab.href ? 'page' : undefined}
            className={`min-h-11 flex items-center font-semibold border-b-2 -mb-px ${
              pathname === tab.href
                ? 'border-azure text-azure'
                : 'border-transparent text-muted hover:text-navy'
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}
