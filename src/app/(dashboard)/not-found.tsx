import { BackLink, EmptyState, Page } from '@/components/ui'

export default function NotFound() {
  return (
    <Page narrow>
      <BackLink href="/dashboard">Dashboard</BackLink>
      <EmptyState icon="menu_book" title="This page could not be found">
        The link may be old, or the content may have been removed.
      </EmptyState>
    </Page>
  )
}
