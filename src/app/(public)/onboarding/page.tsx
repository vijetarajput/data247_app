'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { User } from '@supabase/supabase-js'
import SignOutButton from '@/components/SignOutButton'
import { BTN_PRIMARY, CARD, Icon, Logo } from '@/components/ui'
import { createClient } from '@/lib/supabase/client'

/* ---------- Types & data ---------- */

type Step = 1 | 2 | 3

type Option = {
  value: string
  title: string
  subtitle: string
  tags: string[]
  icon: string
  iconBg: string
  iconColor: string
  badge?: string
  comingSoon?: boolean
}

type GoalOption = {
  value: string
  title: string
  icon: string
  iconColor: string
}

const COURSES: Option[] = [
  {
    value: 'data-analytics',
    title: 'Data Analytics',
    subtitle: 'Master the tools used by Data Analysts daily',
    tags: ['SQL', 'Python', 'Excel', 'Power BI'],
    icon: 'bar_chart',
    iconBg: 'bg-azure-soft',
    iconColor: 'text-navy',
  },
  {
    value: 'data-science',
    title: 'Data Science',
    subtitle: 'Build ML models and work with advanced data',
    tags: ['Python', 'Statistics', 'ML', 'Deep Learning', 'AI'],
    icon: 'psychology',
    iconBg: 'bg-azure-soft',
    iconColor: 'text-azure',
    comingSoon: true,
  },
  {
    value: 'both',
    title: 'Both Courses',
    subtitle: 'Complete preparation for any data role',
    tags: ['All modules included', 'Best value'],
    icon: 'layers',
    iconBg: 'bg-azure-soft',
    iconColor: 'text-azure',
    badge: 'Popular',
    comingSoon: true,
  },
]

const LEVELS: Option[] = [
  {
    value: 'beginner',
    title: 'Beginner',
    subtitle: 'No prior experience in data or analytics',
    tags: ['Starting from scratch', 'Needs full curriculum'],
    icon: 'school',
    iconBg: 'bg-azure-soft',
    iconColor: 'text-navy',
  },
  {
    value: 'intermediate',
    title: 'Intermediate',
    subtitle: 'Some knowledge, looking to go deeper',
    tags: ['Knows basics', 'Needs depth'],
    icon: 'trending_up',
    iconBg: 'bg-azure-soft',
    iconColor: 'text-azure',
  },
  {
    value: 'advanced',
    title: 'Advanced',
    subtitle: 'Strong foundation, need interview readiness',
    tags: ['Interview prep focus', 'Advanced topics'],
    icon: 'workspace_premium',
    iconBg: 'bg-azure-soft',
    iconColor: 'text-azure',
  },
]

const GOALS: GoalOption[] = [
  { value: 'new-job', title: 'Get a new job', icon: 'work', iconColor: 'text-navy' },
  { value: 'switch-careers', title: 'Switch careers', icon: 'sync_alt', iconColor: 'text-azure' },
  {
    value: 'upskill',
    title: 'Upskill at current job',
    icon: 'trending_up',
    iconColor: 'text-azure',
  },
  { value: 'freelancing', title: 'Freelancing', icon: 'laptop', iconColor: 'text-azure' },
]

const PROGRESS_SHIFT: Record<Step, string> = {
  1: '-translate-x-2/3',
  2: '-translate-x-1/3',
  3: 'translate-x-0',
}

/* ---------- Small components ---------- */

function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="animate-spin border-2 border-white border-t-transparent rounded-full w-4 h-4"
    />
  )
}

function cardState(selected: boolean) {
  return selected
    ? 'border-azure bg-azure-soft'
    : 'border-line bg-white hover:border-line-strong hover:bg-ground'
}

function CheckBadge() {
  return (
    <span className="absolute top-3 right-3 w-6 h-6 rounded-full bg-azure flex items-center justify-center">
      <Icon name="check" className="text-white text-[16px]" />
    </span>
  )
}

function OptionCard({
  option,
  selected,
  onSelect,
}: {
  option: Option
  selected: boolean
  onSelect: () => void
}) {
  const disabled = !!option.comingSoon
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-disabled={disabled}
      disabled={disabled}
      onClick={disabled ? undefined : onSelect}
      className={`relative w-full p-4 rounded-xl border-2 transition-colors text-left ${
        disabled
          ? 'border-line bg-white opacity-60 cursor-not-allowed'
          : `cursor-pointer ${cardState(selected)}`
      }`}
    >
      {selected && <CheckBadge />}
      <div className="flex items-start gap-4">
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${option.iconBg}`}
        >
          <Icon name={option.icon} className={`${option.iconColor} text-[22px]`} />
        </div>
        <div className="pr-6">
          <div className="flex items-center">
            <p className="font-semibold text-ink">{option.title}</p>
            {option.comingSoon ? (
              <span className="text-[13px] bg-line text-muted px-2 py-0.5 rounded-md font-semibold ml-2">
                Coming soon
              </span>
            ) : (
              option.badge && (
                <span className="bg-azure text-white text-[13px] font-semibold px-2 py-0.5 rounded-md ml-2">
                  {option.badge}
                </span>
              )
            )}
          </div>
          <p className="text-sm text-muted mt-0.5">{option.subtitle}</p>
          <div className="flex flex-wrap gap-1 mt-2">
            {option.tags.map((tag) => (
              <span
                key={tag}
                className="text-[13px] px-2.5 py-0.5 rounded-md bg-ground text-muted font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </button>
  )
}

function StepHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <>
      <h1 className="font-semibold text-[26px] leading-tight tracking-tight text-navy">{title}</h1>
      <p className="text-muted mt-2 mb-6">{subtitle}</p>
    </>
  )
}

function PrimaryButton({
  children,
  disabled,
  loading,
  onClick,
}: {
  children: React.ReactNode
  disabled?: boolean
  loading?: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || loading}
      className={`${BTN_PRIMARY} w-full mt-6`}
    >
      {loading && <Spinner />}
      {children}
    </button>
  )
}

function BackButton({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <div className="text-center mt-3">
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        className="text-muted min-h-11 underline cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Back
      </button>
    </div>
  )
}

/* ---------- Page ---------- */

export default function OnboardingPage() {
  const router = useRouter()

  const [currentStep, setCurrentStep] = useState<Step>(1)
  const [selectedCourse, setSelectedCourse] = useState('')
  const [selectedLevel, setSelectedLevel] = useState('')
  const [selectedGoal, setSelectedGoal] = useState('')

  const [user, setUser] = useState<User | null>(null)
  const [isChecking, setIsChecking] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')

  // Route protection: must be signed in, and skip onboarding if already enrolled.
  useEffect(() => {
    let cancelled = false

    async function checkAccess() {
      try {
        const supabase = createClient()
        const { data } = await supabase.auth.getUser()

        if (!data.user) {
          router.replace('/login')
          return
        }

        const [{ data: profile }, { data: admin }] = await Promise.all([
          supabase.from('users').select('is_enrolled').eq('id', data.user.id).maybeSingle(),
          supabase.from('admins').select('user_id').eq('user_id', data.user.id).maybeSingle(),
        ])

        if (admin || profile?.is_enrolled) {
          window.location.replace(admin ? '/admin' : '/dashboard')
          return
        }

        if (!cancelled) {
          setUser(data.user)
          setIsChecking(false)
        }
      } catch {
        router.replace('/login')
      }
    }

    checkAccess()
    return () => {
      cancelled = true
    }
  }, [router])

  async function handleFinish() {
    if (!user || !selectedGoal || isSaving) return

    setError('')
    setIsSaving(true)
    try {
      const supabase = createClient()
      const { error: upsertError } = await supabase.from('users').upsert({
        id: user.id,
        full_name: String(user.user_metadata?.full_name || '').slice(0, 100),
        email: user.email,
        course: selectedCourse,
        experience_level: selectedLevel,
        goal: selectedGoal,
        is_enrolled: true,
        enrolled_at: new Date().toISOString(),
      })

      if (upsertError) {
        setError(upsertError.message)
        setIsSaving(false)
        return
      }

      // A full page load, so pages preloaded while signed out are not reused.
      window.location.assign('/dashboard')
    } catch {
      setError('Something went wrong. Please try again.')
      setIsSaving(false)
    }
  }

  if (isChecking) {
    return (
      <div className="min-h-dvh bg-ground flex items-center justify-center">
        <span
          role="status"
          aria-label="Loading"
          className="animate-spin border-2 border-azure border-t-transparent rounded-full w-6 h-6"
        />
      </div>
    )
  }

  return (
    <div className="min-h-dvh bg-ground flex flex-col">
      {/* Top bar */}
      <header className="h-16 bg-white border-b border-line px-4 sm:px-6 lg:px-10 flex items-center justify-between">
        <Logo />
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted font-medium">Step {currentStep} of 3</span>
          <SignOutButton className="min-h-11 text-sm font-semibold text-azure whitespace-nowrap cursor-pointer" />
        </div>
      </header>

      {/* Progress bar */}
      <div className="w-full h-1.5 bg-line overflow-hidden">
        <div className={`h-full bg-azure transition-transform ${PROGRESS_SHIFT[currentStep]}`} />
      </div>

      {/* Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className={`${CARD} p-6 sm:p-8 w-full max-w-xl`}>
          {currentStep === 1 && (
            <>
              <StepHeader
                title="Which course do you want to start with?"
                subtitle="You can always switch tracks later."
              />
              <div role="radiogroup" aria-label="Course" className="space-y-3">
                {COURSES.map((course) => (
                  <OptionCard
                    key={course.value}
                    option={course}
                    selected={selectedCourse === course.value}
                    onSelect={() => setSelectedCourse(course.value)}
                  />
                ))}
              </div>
              <PrimaryButton
                disabled={selectedCourse !== 'data-analytics'}
                onClick={() => setCurrentStep(2)}
              >
                Continue
              </PrimaryButton>
            </>
          )}

          {currentStep === 2 && (
            <>
              <StepHeader
                title="What's your current experience level?"
                subtitle="We'll personalise your learning path based on this."
              />
              <div role="radiogroup" aria-label="Experience level" className="space-y-3">
                {LEVELS.map((level) => (
                  <OptionCard
                    key={level.value}
                    option={level}
                    selected={selectedLevel === level.value}
                    onSelect={() => setSelectedLevel(level.value)}
                  />
                ))}
              </div>
              <PrimaryButton disabled={!selectedLevel} onClick={() => setCurrentStep(3)}>
                Continue
              </PrimaryButton>
              <BackButton onClick={() => setCurrentStep(1)} />
            </>
          )}

          {currentStep === 3 && (
            <>
              <StepHeader
                title="What's your main goal?"
                subtitle="This helps us show you the most relevant content."
              />
              <div role="radiogroup" aria-label="Goal" className="grid grid-cols-2 gap-3">
                {GOALS.map((goal) => {
                  const selected = selectedGoal === goal.value
                  return (
                    <button
                      key={goal.value}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setSelectedGoal(goal.value)}
                      className={`relative p-4 rounded-xl border-2 cursor-pointer transition-colors text-center flex flex-col items-center gap-2 ${cardState(
                        selected
                      )}`}
                    >
                      {selected && <CheckBadge />}
                      <Icon name={goal.icon} className={`${goal.iconColor} text-[28px]`} />
                      <span className="text-[15px] font-semibold text-ink">{goal.title}</span>
                    </button>
                  )
                })}
              </div>
              <PrimaryButton disabled={!selectedGoal} loading={isSaving} onClick={handleFinish}>
                Get started
              </PrimaryButton>
              {error && (
                <p role="alert" className="text-bad text-sm mt-1 text-center">
                  {error}
                </p>
              )}
              <BackButton onClick={() => setCurrentStep(2)} disabled={isSaving} />
            </>
          )}
        </div>
      </main>
    </div>
  )
}
