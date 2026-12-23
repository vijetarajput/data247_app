const PAGE = 1000

/** Supabase returns at most 1,000 rows per request, so this reads page by page. */
export async function fetchAll<T>(
  readPage: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: unknown }>
): Promise<{ data: T[]; error: unknown }> {
  const all: T[] = []
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await readPage(from, from + PAGE - 1)
    if (error) return { data: all, error }
    all.push(...(data ?? []))
    if (!data || data.length < PAGE) return { data: all, error: null }
  }
}
