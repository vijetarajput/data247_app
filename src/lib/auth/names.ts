/** "Priya Sharma" -> "Priya". Returns null when no name is known. */
export function firstName(name: string | null | undefined): string | null {
  const first = name?.trim().split(/\s+/)[0]
  return first || null
}
