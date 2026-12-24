import type { Metadata } from 'next'
import { ContactEmail, InfoPage, InfoSection } from '../_info-page'

export const metadata: Metadata = { title: 'Privacy Policy' }

export default function PrivacyPage() {
  return (
    <InfoPage title="Privacy Policy" backHref="/" backLabel="Back to home">
      <p>Last updated: 24 December 2026</p>
      <p>
        DATA247 is run by Vijetasingh Rajput in India. This page explains what personal data we
        collect on data247.co.in, why we use it, and the choices you have.
      </p>

      <InfoSection title="What we collect">
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong>Account:</strong> your name, email address and password. We cannot see your
            password; it is stored in a scrambled form.
          </li>
          <li>
            <strong>Google sign-in, if you use it:</strong> the name, email address and profile
            picture link that Google shares. We never get your Google password.
          </li>
          <li>
            <strong>Your choices:</strong> the course, experience level and goal you pick when you
            join.
          </li>
          <li>
            <strong>Your learning:</strong> notes you mark as completed and your latest answer to
            each MCQ.
          </li>
          <li>
            <strong>Your activity:</strong> the days you open the app, and which sections and
            modules you open on each day.
          </li>
          <li>
            <strong>Technical records:</strong> details such as IP address, browser and time of
            visit, which our service providers log to run and protect the website.
          </li>
          <li>
            <strong>Messages:</strong> what you write if you email us.
          </li>
        </ul>
      </InfoSection>

      <InfoSection title="Why we use it">
        <p>
          To sign you in, show your notes and progress, answer your questions, keep the website
          secure, and see which parts are used most so that we can improve them. We do not sell your data, show ads or use advertising trackers.
        </p>
      </InfoSection>

      <InfoSection title="Who handles it for us">
        <ul className="list-disc pl-5 space-y-1">
          <li>
            <strong>Supabase</strong> stores accounts and learning data, on servers in Singapore.
          </li>
          <li>
            <strong>Vercel</strong> hosts the website.
          </li>
          <li>
            <strong>Google</strong> provides Google sign-in and our email inbox.
          </li>
        </ul>
        <p>
          These companies may process data outside India. We may also share data when the law
          requires it.
        </p>
      </InfoSection>

      <InfoSection title="Cookies">
        <p>
          We use only the cookies needed to keep you signed in. Your browser also keeps the answers
          of your latest MCQ test in each module, so that a refresh does not lose them.
        </p>
      </InfoSection>

      <InfoSection title="How long we keep it">
        <p>
          We keep your data while you have an account. You can delete your account in Settings, or
          ask us to do it. Your profile, progress, answers and activity are deleted with it, unless the law
          requires us to keep something. Copies in backups and provider logs may remain for a
          limited time.
        </p>
      </InfoSection>

      <InfoSection title="Your choices">
        <p>
          You can ask us for a copy of your data, a correction, or deletion of your account. You
          can also withdraw your consent or make a complaint. Write to <ContactEmail /> from the
          email address of your account. If we do not resolve your complaint, you can approach the
          Data Protection Board of India as the law allows.
        </p>
      </InfoSection>

      <InfoSection title="If you are under 18">
        <p>
          Please do not create an account yourself. A parent or guardian should first write to us
          and give permission.
        </p>
      </InfoSection>

      <InfoSection title="Changes and contact">
        <p>
          If we change this policy, we will update this page and its date. For any privacy
          question, write to Vijetasingh Rajput at <ContactEmail />.
        </p>
      </InfoSection>
    </InfoPage>
  )
}
