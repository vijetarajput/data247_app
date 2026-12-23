import Image from 'next/image'
import Link from 'next/link'
import HeroQuiz from '@/components/HeroQuiz'
import { CoverArt } from '@/components/cover-art'
import { BTN_PRIMARY, Icon, Logo } from '@/components/ui'
import { MODULES, VIDEO_PRICE_INR, type ModuleSlug } from '@/lib/modules'

/* ---------- Data ---------- */

const NAV_LINKS = [
  { label: 'Modules', href: '#modules' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
]

/** Published notes for each module. Update when more are added. */
const NOTES: Record<ModuleSlug, string> = {
  sql: '12 notes in Hinglish',
  python: '14 notes in Hinglish',
  excel: '14 notes in English',
  'power-bi': '32 notes in English',
}

const PRICING_ROWS = [
  { label: 'Notes', detail: 'All four modules', value: 'Free' },
  { label: 'MCQ practice', detail: 'Questions are being added', value: 'Free' },
  {
    label: 'Video lectures',
    detail: 'Coming soon',
    value: 'Free during launch',
    planned: VIDEO_PRICE_INR,
  },
]

const FOOTER_LINKS = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
]

const WRAP = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-10'
const H2 = 'font-display font-extrabold text-[30px] sm:text-[40px] leading-[1.1] tracking-tight'

/* ---------- Sections ---------- */

function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-navy text-white">
      <nav aria-label="Main" className={`${WRAP} h-16 flex items-center justify-between gap-4`}>
        <a href="#top" aria-label="DATA247 home">
          <Logo onDark />
        </a>
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium text-haze hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
        <Link
          href="/login"
          className="rounded-xl bg-white text-navy font-bold text-[15px] px-4 min-h-11 inline-flex items-center hover:bg-azure-soft transition-colors"
        >
          Log in
        </Link>
      </nav>
    </header>
  )
}

/** Columns that rise from left to right behind the first screen. */
function RisingColumns() {
  const heights = [10, 15, 13, 21, 26, 24, 34, 42, 40, 53, 64, 80]
  return (
    <div aria-hidden="true" className="absolute inset-0 flex items-end gap-2 sm:gap-4 px-2 sm:px-4">
      {heights.map((h, i) => (
        <div key={i} className="flex-1 rounded-t-lg bg-navy-soft" style={{ height: `${h}%` }} />
      ))}
    </div>
  )
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy text-white">
      <RisingColumns />
      <div
        className={`${WRAP} relative py-12 lg:py-20 grid lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-14 items-center`}
      >
        <div>
          <h1 className="font-display font-extrabold text-[44px] sm:text-[60px] lg:text-[68px] leading-[1.02] tracking-tight">
            From college to cabin
          </h1>
          <p className="mt-5 text-lg sm:text-xl leading-relaxed text-[#dbe3f5] max-w-lg">
            SQL, Python, Excel aur Power BI seekho, aasaan Hinglish aur English mein. Notes padho,
            MCQ solve karo, aur data analyst interview ke liye taiyar ho jao.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/login" className={`${BTN_PRIMARY} min-h-14 px-7 text-base`}>
              Start learning free
              <Icon name="arrow_forward" className="text-[20px]" />
            </Link>
            <a
              href="#modules"
              className="min-h-11 inline-flex items-center font-semibold underline underline-offset-[6px] decoration-haze hover:decoration-white"
            >
              See all modules
            </a>
          </div>
        </div>
        <HeroQuiz />
      </div>
    </section>
  )
}

function Modules() {
  return (
    <section id="modules" className="bg-white py-16 lg:py-24 scroll-mt-16">
      <div className={WRAP}>
        <h2 className={`${H2} text-navy`}>Four skills every data analyst uses</h2>
        <p className="mt-3 text-lg text-muted max-w-2xl">
          Har module ke notes basics se shuru hote hain aur ek ek topic karke aage badhte hain.
        </p>
        <div className="mt-10 grid sm:grid-cols-2 gap-5">
          {MODULES.map((module) => (
            <Link
              key={module.slug}
              href={`/notes/${module.slug}?lang=${
                module.slug === 'sql' || module.slug === 'python' ? 'hi' : 'en'
              }`}
              prefetch={false}
              className={`group relative overflow-hidden rounded-3xl p-6 sm:p-8 h-[330px] sm:h-[380px] ${module.cover} ${module.coverText}`}
            >
              <h3 className="font-display font-extrabold text-[32px] leading-none">
                {module.name}
              </h3>
              <p className="mt-2">{module.tagline}</p>
              <p className="mt-1 font-bold">{NOTES[module.slug]}</p>
              <CoverArt
                slug={module.slug}
                className="absolute right-0 sm:right-4 -bottom-6 w-[min(86%,350px)] h-auto group-hover:-translate-y-2 transition-transform duration-300"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function StepNotes() {
  return (
    <div className="bg-white text-ink rounded-2xl p-5">
      <p className="font-bold">INNER JOIN kya hai?</p>
      <p className="text-[15px] text-muted mt-1">
        Dono tables ki sirf matching rows milti hain. Match nahi, to row nahi.
      </p>
      <pre className="mt-3 rounded-xl bg-navy-deep text-[#dbe3f5] text-[13px] leading-6 p-4 overflow-x-auto">
        <span className="text-brand">SELECT</span> c.name, o.amount{'\n'}
        <span className="text-brand">FROM</span> customers c{'\n'}
        <span className="text-brand">INNER JOIN</span> orders o{'\n'}
        {'  '}
        <span className="text-brand">ON</span> c.id = o.customer_id;
      </pre>
    </div>
  )
}

function StepPractice() {
  const options = [
    { text: 'LOWER()', style: 'border-line text-faint' },
    { text: 'UPPER()', style: 'border-good bg-good-soft' },
    { text: 'TRIM()', style: 'border-line text-faint' },
  ]
  return (
    <div className="bg-white text-ink rounded-2xl p-5">
      <p className="font-bold">Text ko CAPITAL letters me badalne ka function?</p>
      <ul className="mt-3 space-y-2">
        {options.map((o) => (
          <li
            key={o.text}
            className={`rounded-xl border-2 px-3 py-2.5 text-[15px] font-semibold flex justify-between ${o.style}`}
          >
            {o.text}
            {o.text === 'UPPER()' && <Icon name="check_circle" className="text-[20px] text-good" />}
          </li>
        ))}
      </ul>
    </div>
  )
}

function StepProgress() {
  const rows = [
    { name: 'SQL Fundamentals', done: true },
    { name: 'Aggregate Functions', done: true },
    { name: 'GROUP BY', done: true },
    { name: 'JOINs', done: false },
  ]
  return (
    <div className="bg-white text-ink rounded-2xl p-5">
      <p className="font-bold">SQL notes</p>
      <ul className="mt-2 divide-y divide-line">
        {rows.map((r) => (
          <li key={r.name} className="py-2.5 flex items-center justify-between text-[15px]">
            {r.name}
            {r.done ? (
              <Icon name="check_circle" className="text-[22px] text-good" />
            ) : (
              <span className="text-sm font-bold text-brand-ink">Next</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

const STEPS = [
  {
    title: 'Read the note',
    body: 'SQL aur Python ke notes Hinglish mein, Excel aur Power BI ke English mein.',
    Picture: StepNotes,
  },
  {
    title: 'Solve MCQs',
    body: 'Har answer ke saath explanation, taaki galti dobara na ho. Questions are being added.',
    Picture: StepPractice,
  },
  {
    title: 'Track what is left',
    body: 'Har note complete karo aur dekho aage kya padhna hai, phone par bhi aur laptop par bhi.',
    Picture: StepProgress,
  },
]

function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-navy text-white py-16 lg:py-24 scroll-mt-16">
      <div className={WRAP}>
        <h2 className={H2}>Read, practise, repeat</h2>
        <ol className="mt-10 grid lg:grid-cols-3 gap-10 lg:gap-8">
          {STEPS.map(({ title, body, Picture }) => (
            <li key={title} className="flex flex-col">
              <h3 className="font-display font-bold text-2xl">{title}</h3>
              <p className="mt-2 mb-5 text-[#dbe3f5] lg:min-h-[4.5rem]">{body}</p>
              <Picture />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Pricing() {
  return (
    <section id="pricing" className="bg-white py-16 lg:py-24 scroll-mt-16">
      <div className={`${WRAP} grid lg:grid-cols-[1fr_1.4fr] gap-8 lg:gap-16`}>
        <div>
          <h2 className={`${H2} text-navy`}>Everything is free during launch</h2>
          <p className="mt-3 text-lg text-muted">No card and no payment needed to join.</p>
        </div>
        <dl className="border-t-4 border-navy">
          {PRICING_ROWS.map((row) => (
            <div
              key={row.label}
              className="py-5 border-b border-line flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1"
            >
              <dt>
                <span className="font-display font-bold text-xl text-navy">{row.label}</span>
                <span className="block text-muted">{row.detail}</span>
              </dt>
              <dd className="font-display font-extrabold text-xl text-good">
                {row.planned && <s className="text-faint font-semibold mr-2">₹{row.planned}</s>}
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Closing() {
  return (
    <section className="bg-brand text-navy-deep overflow-hidden">
      <div className={`${WRAP} grid lg:grid-cols-2 items-center gap-10 py-14 lg:py-16`}>
        <div>
          <h2 className={H2}>Aaj pehla note padho</h2>
          <p className="mt-3 text-lg max-w-md">
            Google se login karo aur SQL Fundamentals se shuru karo.
          </p>
          <Link
            href="/login"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-navy text-white font-bold min-h-14 px-7 hover:bg-navy-soft transition-colors"
          >
            Join free
            <Icon name="arrow_forward" className="text-[20px]" />
          </Link>
        </div>
        <Image
          src="/student.webp"
          alt="Student in an orange hoodie learning on a laptop, with charts around"
          width={1100}
          height={971}
          sizes="(min-width: 1024px) 480px, 92vw"
          className="w-full max-w-[480px] h-auto rounded-3xl lg:justify-self-end"
        />
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-navy-deep text-haze py-10">
      <div className={`${WRAP} flex flex-col md:flex-row md:items-center justify-between gap-6`}>
        <div>
          <Logo onDark />
          <p className="text-sm mt-1">© 2026 DATA247. All rights reserved.</p>
        </div>
        <ul className="flex flex-wrap gap-x-7 gap-y-2 text-[15px]">
          {FOOTER_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-white transition-colors">
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href="mailto:data247official@gmail.com"
              className="hover:text-white transition-colors"
            >
              data247official@gmail.com
            </a>
          </li>
        </ul>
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
        <Modules />
        <HowItWorks />
        <Pricing />
        <Closing />
      </main>
      <Footer />
    </>
  )
}
