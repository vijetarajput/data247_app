'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const TABS = [
  { label: 'MCQs', href: '/admin/mcqs' },
  { label: 'Videos', href: '/admin/videos' },
  { label: 'Notes', href: '/admin/notes' },
]

export default function AdminTabs() {
  const pathname = usePathname()
  return (
    <nav aria-label="Content type" className="flex gap-6 border-b border-line mb-6">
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
    </nav>
  )
}
