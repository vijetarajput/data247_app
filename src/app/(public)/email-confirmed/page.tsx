import type { Metadata } from 'next'
import { BTN_PRIMARY } from '@/components/ui'
import { getUser } from '@/lib/auth/require-user'
import { InfoPage } from '../_info-page'

export const metadata: Metadata = { title: 'Email Confirmed' }

type Props = { searchParams: Promise<{ error?: string }> }

/** Opened by the link in the sign-up email. */
export default async function EmailConfirmedPage({ searchParams }: Props) {
  const { user } = await getUser()

  if (!user && (await searchParams).error) {
    return (
      <InfoPage title="This link is old or already used" backHref="/" backLabel="Back to home page">
        <p>
          If you have already confirmed your email, log in. If not, sign up again with the same
          email to get a new link.
        </p>
        <LinkButton href="/login">Log in or sign up</LinkButton>
      </InfoPage>
    )
  }

  return (
    <InfoPage title="Email confirmed" backHref="/" backLabel="Back to home page">
      <p role="status">
        {user
          ? 'Your account is ready.'
          : 'Your account is ready. Log in with your email and password.'}
      </p>
      <LinkButton href={user ? '/auth/home' : '/login'}>
        {user ? 'Start learning' : 'Log in'}
      </LinkButton>
    </InfoPage>
  )
}

/** A plain link, so the next page loads fresh with the new sign-in. */
function LinkButton({ href, children }: { href: string; children: string }) {
  return (
    <p className="pt-2">
      <a href={href} className={BTN_PRIMARY}>
        {children}
      </a>
    </p>
  )
}
