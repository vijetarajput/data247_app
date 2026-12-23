'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Plus_Jakarta_Sans } from 'next/font/google'
import { Icon } from '@/components/ui'
import { MODULES, VIDEO_PRICE_INR } from '@/lib/modules'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: '700' })

/* ---------- Helpers ---------- */

function Logo({ textClassName = 'text-[#00236f]' }: { textClassName?: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="bg-[#00236f] w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm">
        D
      </div>
      <span className={`${textClassName} font-bold text-lg`}>DATA247</span>
    </div>
  )
}

/* ---------- Data ---------- */

const NAV_LINKS = [
  { label: 'What you get', href: '#sections' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'How it works', href: '#how-it-works' },
]

const VALUE_CHIPS = [
  { icon: 'translate', label: 'Hindi and English notes' },
  { icon: 'quiz', label: 'Module-wise MCQs' },
  { icon: 'play_circle', label: 'Video lectures' },
]

const PRICING_ROWS = [
  { label: 'Notes in Hindi and English', value: 'Free' },
  { label: 'MCQ practice', value: 'Free' },
  { label: 'Video lectures', value: 'Free during launch', planned: VIDEO_PRICE_INR },
]

const SECTIONS = [
  {
    icon: 'menu_book',
    title: 'Notes',
    body: 'SQL and Python notes in Hinglish. Excel and Power BI notes in English.',
    href: '/notes',
  },
  {
    icon: 'quiz',
    title: 'MCQ Practice',
    body: 'Module-wise questions with explanations. Questions are being added.',
    href: '/mcq',
  },
  {
    icon: 'play_circle',
    title: 'Video Lectures',
    body: 'Module-wise lectures. Coming soon, and free during launch.',
    href: '/videos',
  },
]

const STEPS = [
  { num: '1', title: 'Join free', body: 'Create your account with email or Google.' },
  { num: '2', title: 'Read the notes', body: 'Pick a module and learn at your own pace.' },
  { num: '3', title: 'Practise', body: 'Answer MCQs and see what to revise.' },
]

const FOOTER_LINKS = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
]

/* ---------- Sections ---------- */

function JoinButton() {
  return (
    <Link
      href="/login"
      className="bg-[#00236f] text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[#1e3a8a] transition-colors whitespace-nowrap"
    >
      Join free
    </Link>
  )
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-[#faf8ff]/85 backdrop-blur-xl border-b border-[#c5c5d3]/30 shadow-sm">
      <nav className="h-16 max-w-7xl mx-auto px-4 md:px-6 lg:px-10 flex items-center justify-between">
        <a href="#" aria-label="DATA247 home">
          <Logo />
        </a>

        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="px-3 py-1 text-sm font-medium text-[#444651] hover:text-[#131b2e] transition-colors">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <JoinButton />
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="lg:hidden flex items-center justify-center w-9 h-9 rounded-lg text-[#444651] hover:bg-[#eaedff] transition-colors"
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="lg:hidden border-t border-[#c5c5d3]/30 bg-[#faf8ff] px-4 md:px-6 py-3 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="px-3 py-2 text-sm font-medium text-[#444651] hover:text-[#131b2e] transition-colors">
              {link.label}
            </a>
          ))}
          <Link href="/login" className="px-3 py-2 text-sm text-[#444651] hover:text-[#131b2e] transition-colors">
            Login
          </Link>
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-[#faf8ff] via-[#f2f3ff]/40 to-[#faf8ff]">
      <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-10 space-y-6">
        <h1
          className={`${jakarta.className} text-[40px] leading-[48px] md:text-[48px] md:leading-[56px] tracking-tight font-bold text-[#00236f]`}
        >
          Learn. Practice. Prepare.
          <span className="block text-[#0051d5]">Data analytics, in Hindi and English.</span>
        </h1>

        <p className="text-[#444651] text-base leading-6 max-w-2xl">
          Simple notes and practice for students, freshers and career switchers in India. Learn
          SQL, Python, Excel and Power BI at your own pace.
        </p>

        <div className="flex flex-wrap gap-2">
          {VALUE_CHIPS.map((chip) => (
            <div
              key={chip.label}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white shadow-sm border border-[#e2e7ff]"
            >
              <Icon name={chip.icon} className="text-[#0051d5] text-[20px]" />
              <span className="text-xs font-medium text-[#131b2e]">{chip.label}</span>
            </div>
          ))}
        </div>

        <Link
          href="/login"
          className="inline-flex items-center gap-2 bg-[#00236f] text-white font-semibold text-sm px-6 py-3 rounded-lg shadow-sm hover:bg-[#1e3a8a] transition-all"
        >
          Start learning free
          <Icon name="arrow_forward" className="text-[18px]" />
        </Link>
      </div>
    </section>
  )
}

function Sections() {
  return (
    <section id="sections" className="py-16 bg-[#f2f3ff]/50 scroll-mt-16">
      <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-10 space-y-8">
        <h2 className="text-[#00236f] font-bold text-[28px]">What you get</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SECTIONS.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-[#e2e7ff]"
            >
              <Icon name={section.icon} className="text-[#0051d5] text-[28px]" />
              <h3 className="font-semibold text-[#00236f] text-base mt-3">{section.title}</h3>
              <p className="text-sm text-[#444651] mt-1">{section.body}</p>
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm text-[#444651]">
          <span>Modules:</span>
          {MODULES.map((module) => (
            <span
              key={module.slug}
              className="bg-white border border-[#e2e7ff] text-[#00236f] font-medium px-3 py-1 rounded-full"
            >
              {module.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function Pricing() {
  return (
    <section id="pricing" className="py-16 bg-[#faf8ff] scroll-mt-16">
      <div className="max-w-xl mx-auto px-4 md:px-6">
        <div className="bg-white rounded-xl p-6 md:p-8 shadow-md border border-[#e2e7ff]">
          <h2 className="text-[#00236f] font-bold text-[28px] text-center">Free to start</h2>
          <ul className="mt-6 divide-y divide-[#e2e7ff]">
            {PRICING_ROWS.map((row) => (
              <li key={row.label} className="flex justify-between gap-4 py-3 text-sm">
                <span className="text-[#131b2e]">{row.label}</span>
                <span className="font-semibold text-right text-[#004a31]">
                  {row.planned && (
                    <s className="text-[#757682] font-normal mr-2">₹{row.planned}</s>
                  )}
                  {row.value}
                </span>
              </li>
            ))}
          </ul>
          <Link
            href="/login"
            className="mt-6 block bg-[#00236f] text-white text-sm font-semibold py-3 rounded-lg hover:bg-[#1e3a8a] transition-colors text-center"
          >
            Create free account
          </Link>
        </div>
      </div>
    </section>
  )
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 bg-[#f2f3ff]/50 scroll-mt-16">
      <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-10 text-center space-y-12">
        <div className="space-y-2">
          <p className="text-[#0051d5] text-xs font-semibold uppercase tracking-wider">
            Simple Process
          </p>
          <h2 className="text-[#00236f] font-bold text-[28px]">
            Start in 3 steps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="absolute top-8 left-1/4 right-1/4 h-px bg-[#e2e7ff] hidden md:block" />
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="relative flex flex-col items-center text-center space-y-3"
            >
              <div className="w-16 h-16 rounded-full bg-[#00236f] text-white flex items-center justify-center font-bold text-xl">
                {step.num}
              </div>
              <h3 className="font-semibold text-[#00236f] text-base">{step.title}</h3>
              <p className="text-xs text-[#444651] max-w-[200px]">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-[#131b2e] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Logo textClassName="text-white" />
            <p className="text-sm text-[#90a8ff] mt-2">
              Data career preparation in Hindi and English.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#90a8ff] uppercase tracking-wider mb-3">
              Links
            </p>
            <ul className="text-sm text-[#90a8ff] space-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#90a8ff] uppercase tracking-wider mb-3">
              Contact
            </p>
            <p className="text-sm text-[#90a8ff]">data247official@gmail.com</p>
          </div>
        </div>

        <div className="border-t border-[#283044] mt-8 pt-6">
          <p className="text-xs text-[#90a8ff] text-center">
            © 2026 DATA247. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ---------- Page ---------- */

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Sections />
        <Pricing />
        <HowItWorks />
      </main>
      <Footer />
    </>
  )
}
