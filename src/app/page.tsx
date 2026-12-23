import Link from 'next/link'
import HeroQuiz from '@/components/HeroQuiz'
import { BTN_PRIMARY, CARD, Icon, Logo, ModuleIcon } from '@/components/ui'
import { MODULES, VIDEO_PRICE_INR, type Language, type ModuleSlug } from '@/lib/modules'

/* ---------- Data ---------- */

const NAV_LINKS = [
  { label: 'Modules', href: '#modules' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
]

/** Published notes for each module. Update when more are added. */
const CONTENT: Record<ModuleSlug, { count: number; lang: Language; topics: string[] }> = {
  sql: {
    count: 12,
    lang: 'hi',
    topics: ['GROUP BY', 'JOINs', 'Subqueries', 'CASE WHEN', 'CTEs', 'Window functions'],
  },
  python: {
    count: 14,
    lang: 'hi',
    topics: ['Functions', 'Pandas', 'Data cleaning', 'NumPy', 'Matplotlib', 'Seaborn'],
  },
  excel: {
    count: 14,
    lang: 'en',
    topics: [
      'Monthly sales',
      'Store ranking',
      'Profit margin',
      'Sales targets',
      'Discounts',
      'Loyalty programme',
    ],
  },
  'power-bi': {
    count: 32,
    lang: 'en',
    topics: [
      'Data models',
      'CALCULATE',
      'Time intelligence',
      'Row-level security',
      'Performance',
      'PL-300 mapping',
    ],
  },
}

const NOTE_COUNT = Object.values(CONTENT).reduce((sum, m) => sum + m.count, 0)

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
const H2 = 'font-bold text-[28px] sm:text-[36px] leading-tight tracking-tight text-navy'

/* ---------- Sections ---------- */

function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-line">
      <nav aria-label="Main" className={`${WRAP} h-16 flex items-center justify-between gap-4`}>
        <a href="#top" aria-label="DATA247 home">
          <Logo />
        </a>
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium text-muted hover:text-navy transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
        <Link href="/login" className={BTN_PRIMARY}>
          Log in
        </Link>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="bg-navy text-white">
      <div
        className={`${WRAP} py-12 lg:py-20 grid lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-16 items-center`}
      >
        <div>
          <h1 className="font-bold text-[38px] sm:text-[50px] lg:text-[54px] leading-[1.08] tracking-tight">
            Learn data analytics in Hinglish and English
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-haze max-w-lg">
            Structured notes and practice questions in SQL, Python, Excel and Power BI, for
            students, freshers and career switchers in India.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-lg bg-white text-navy font-semibold px-6 min-h-12 hover:bg-azure-soft transition-colors"
            >
              Start learning free
              <Icon name="arrow_forward" className="text-[20px]" />
            </Link>
            <a
              href="#modules"
              className="min-h-11 inline-flex items-center font-semibold hover:underline underline-offset-4"
            >
              View modules
            </a>
          </div>
          <dl className="mt-10 pt-6 border-t border-navy-soft flex gap-10">
            {[
              { label: 'Notes', value: NOTE_COUNT },
              { label: 'Modules', value: MODULES.length },
              { label: 'Price at launch', value: '₹0' },
            ].map((item) => (
              <div key={item.label} className="flex flex-col-reverse">
                <dt className="text-[15px] text-haze">{item.label}</dt>
                <dd className="font-bold text-2xl">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <HeroQuiz />
      </div>
    </section>
  )
}

function Modules() {
  return (
    <section id="modules" className="py-16 lg:py-24 scroll-mt-16">
      <div className={WRAP}>
        <h2 className={H2}>The four core skills of a data analyst</h2>
        <p className="mt-3 text-lg text-muted max-w-2xl">
          Each module is a set of notes that you read in order, one topic at a time.
        </p>
        <div className="mt-10 grid md:grid-cols-2 gap-5">
          {MODULES.map((module) => {
            const { count, lang, topics } = CONTENT[module.slug]
            return (
              <Link
                key={module.slug}
                href="/login"
                className={`${CARD} p-6 sm:p-7 flex flex-col hover:border-azure transition-colors`}
              >
                <div className="flex items-start gap-4">
                  <ModuleIcon module={module} />
                  <div>
                    <h3 className="font-bold text-xl text-navy">{module.name}</h3>
                    <p className="text-muted">
                      {count} notes in {lang === 'hi' ? 'Hinglish' : 'English'}
                    </p>
                  </div>
                </div>
                <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[15px]">
                  {topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2">
                      <Icon name="check" className="text-[20px] text-azure" />
                      {topic}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 pt-5 border-t border-line flex items-center justify-between font-semibold text-azure">
                  View {module.name} notes
                  <Icon name="arrow_forward" className="text-[20px]" />
                </p>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function StepNotes() {
  return (
    <div className={`${CARD} p-5 flex-1`}>
      <p className="font-bold">INNER JOIN kya hai?</p>
      <p className="text-[15px] text-muted mt-1">
        Dono tables ki sirf matching rows milti hain. Match nahi, to row nahi.
      </p>
      <pre className="mt-3 rounded-xl bg-navy-deep text-white text-[13px] leading-6 p-4 overflow-x-auto">
        <span className="text-[#8db8ff]">SELECT</span> c.name, o.amount{'\n'}
        <span className="text-[#8db8ff]">FROM</span> customers c{'\n'}
        <span className="text-[#8db8ff]">INNER JOIN</span> orders o{'\n'}
        {'  '}
        <span className="text-[#8db8ff]">ON</span> c.id = o.customer_id;
      </pre>
    </div>
  )
}

function StepPractice() {
  const options = [
    { text: 'LOWER()', style: 'border-line text-faint' },
    { text: 'UPPER()', style: 'border-azure bg-azure-soft' },
    { text: 'TRIM()', style: 'border-line text-faint' },
  ]
  return (
    <div className={`${CARD} p-5 flex-1`}>
      <p className="font-bold">Text ko CAPITAL letters me badalne ka function?</p>
      <ul className="mt-3 space-y-2">
        {options.map((o) => (
          <li
            key={o.text}
            className={`rounded-xl border px-3 py-2.5 text-[15px] font-semibold flex justify-between ${o.style}`}
          >
            {o.text}
            {o.text === 'UPPER()' && (
              <Icon name="check_circle" className="text-[20px] text-azure" />
            )}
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
    <div className={`${CARD} p-5 flex-1`}>
      <p className="font-bold">SQL notes</p>
      <ul className="mt-2 divide-y divide-line">
        {rows.map((r) => (
          <li key={r.name} className="py-2.5 flex items-center justify-between text-[15px]">
            {r.name}
            {r.done ? (
              <Icon name="check_circle" className="text-[22px] text-azure" />
            ) : (
              <span className="text-sm font-bold text-azure">Next</span>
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
    body: 'SQL and Python are in Hinglish. Excel and Power BI are in English.',
    Picture: StepNotes,
  },
  {
    title: 'Solve MCQs',
    body: 'Every answer comes with an explanation. Questions are being added.',
    Picture: StepPractice,
  },
  {
    title: 'Track your progress',
    body: 'Mark notes as completed and see which one comes next.',
    Picture: StepProgress,
  },
]

function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-16 lg:py-24 scroll-mt-16">
      <div className={WRAP}>
        <h2 className={H2}>How you study here</h2>
        <ol className="mt-10 grid lg:grid-cols-3 gap-10 lg:gap-6">
          {STEPS.map(({ title, body, Picture }) => (
            <li key={title} className="flex flex-col">
              <h3 className="font-bold text-xl text-navy">{title}</h3>
              <p className="mt-2 mb-5 text-muted lg:min-h-12">{body}</p>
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
    <section id="pricing" className="py-16 lg:py-24 scroll-mt-16">
      <div className={`${WRAP} grid lg:grid-cols-[1fr_1.4fr] gap-8 lg:gap-16`}>
        <div>
          <h2 className={H2}>Everything is free during launch</h2>
          <p className="mt-3 text-lg text-muted">No card and no payment needed to join.</p>
        </div>
        <dl className="border-t-2 border-navy">
          {PRICING_ROWS.map((row) => (
            <div
              key={row.label}
              className="py-5 border-b border-line flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1"
            >
              <dt>
                <span className="font-bold text-xl text-navy">{row.label}</span>
                <span className="block text-muted">{row.detail}</span>
              </dt>
              <dd className="font-bold text-xl text-azure">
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
    <section className="bg-azure text-white">
      <div
        className={`${WRAP} py-12 lg:py-14 flex flex-col md:flex-row md:items-center justify-between gap-6`}
      >
        <div>
          <h2 className="font-bold text-[28px] sm:text-[32px] leading-tight tracking-tight">
            Start with SQL Fundamentals
          </h2>
          <p className="mt-2 text-lg">Create a free account with Google or email.</p>
        </div>
        <Link
          href="/login"
          className="self-start md:self-auto shrink-0 inline-flex items-center gap-2 rounded-lg bg-white text-navy font-semibold px-6 min-h-12 hover:bg-azure-soft transition-colors"
        >
          Join free
          <Icon name="arrow_forward" className="text-[20px]" />
        </Link>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-white py-10">
      <div className={`${WRAP} flex flex-col md:flex-row md:items-center justify-between gap-6`}>
        <div>
          <Logo />
          <p className="text-sm text-muted mt-1">© 2026 DATA247. All rights reserved.</p>
        </div>
        <ul className="flex flex-wrap gap-x-7 gap-y-2 text-[15px] text-muted">
          {FOOTER_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-navy transition-colors">
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href="mailto:data247official@gmail.com"
              className="hover:text-navy transition-colors"
            >
              data247official@gmail.com
            </a>
          </li>
          <li>
            <Link
              href="/admin"
              prefetch={false}
              className="text-sm text-faint hover:text-navy transition-colors"
            >
              Admin
            </Link>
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
