import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'My Learning',
  description: 'Excel, SQL, Python, Power BI and Statistics courses for aspiring data analysts.',
}

export default function LearningLayout({ children }: { children: ReactNode }) {
  return children
}
