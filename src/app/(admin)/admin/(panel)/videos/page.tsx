import { LoadError } from '@/components/ui'
import { requireAdmin } from '@/lib/auth/require-user'
import VideoManager from './VideoManager'

export default async function AdminVideosPage() {
  const { supabase } = await requireAdmin()
  const { data, error } = await supabase
    .from('video_lectures')
    .select('id, module, position, title, description, embed_url, is_published')
    .order('position')
  return error ? <LoadError /> : <VideoManager items={data} />
}
