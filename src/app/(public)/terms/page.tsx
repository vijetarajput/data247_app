import type { Metadata } from 'next'
import Link from 'next/link'
import { TEXT_LINK } from '@/components/ui'
import { VIDEO_PRICE_INR } from '@/lib/modules'
import { ContactEmail, InfoPage, InfoSection } from '../_info-page'

export const metadata: Metadata = { title: 'Terms of Service' }

export default function TermsPage() {
  return (
    <InfoPage title="Terms of Service" backHref="/" backLabel="Back to home">
      <p>Last updated: 23 December 2026</p>
      <p>
        These terms apply when you use DATA247 at data247.co.in. DATA247 is run by Vijetasingh
        Rajput in India. If you do not agree with these terms, please do not use the website.
      </p>

      <InfoSection title="Your account">
        <p>
          Give correct details, keep your password private and do not share your account. You must
          be 18 or older. If you are under 18, a parent or guardian must first write to us and give
          permission.
        </p>
      </InfoSection>

      <InfoSection title="Using the content">
        <p>
          The notes, questions and videos belong to DATA247. You may use them for your own
          learning. You may not copy, share, sell or publish them, or use automated tools to
          download them, without our written permission.
        </p>
      </InfoSection>

      <InfoSection title="Price">
        <p>
          Notes and MCQ practice are free. Video lectures have a planned price of ₹
          {VIDEO_PRICE_INR} and are free during launch. If we start charging for anything, we will
          show the price first, and you will pay only if you choose to buy.
        </p>
      </InfoSection>

      <InfoSection title="What we do not promise">
        <p>
          We work to keep the content correct, but it may contain mistakes. DATA247 is for
          learning. We do not promise a job, an interview, a salary or an exam result.
        </p>
      </InfoSection>

      <InfoSection title="Fair use">
        <p>
          Do not try to break into the website, disturb it, or access another person’s data. We
          may suspend or close an account that breaks these terms.
        </p>
      </InfoSection>

      <InfoSection title="Changes to the service">
        <p>
          We may add, change or remove content and features, and the website may sometimes be
          unavailable. You can stop using it at any time, and delete your
          account in Settings.
        </p>
      </InfoSection>

      <InfoSection title="Our responsibility">
        <p>
          As far as the law allows, we are not responsible for indirect losses from using DATA247.
          Nothing in these terms removes rights that the law gives you as a consumer.
        </p>
      </InfoSection>

      <InfoSection title="Law and contact">
        <p>
          The laws of India apply to these terms. If we change them, we will update this page and
          its date. How we handle personal data is explained in our{' '}
          <Link href="/privacy" className={TEXT_LINK}>
            Privacy Policy
          </Link>
          . For questions or complaints, write to <ContactEmail />.
        </p>
      </InfoSection>
    </InfoPage>
  )
}
