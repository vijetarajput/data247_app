import { LoadError, PageHeader } from '@/components/ui'
import { requireAdmin } from '@/lib/auth/require-user'
import { fetchAll } from '@/lib/supabase/fetch-all'
import UserManager, { type UserItem } from './UserManager'

export default async function AdminUsersPage() {
  const { supabase } = await requireAdmin()
  const { data, error } = await fetchAll<UserItem>((from, to) =>
    supabase.rpc('admin_list_users').range(from, to)
  )
  return (
    <>
      <PageHeader title="Users" subtitle="Everyone with an account, newest first." />
      {error ? <LoadError /> : <UserManager users={data} />}
    </>
  )
}
