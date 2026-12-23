/** Shown at once after a click, while the page loads. */
export default function Loading() {
  return (
    <div role="status" aria-label="Loading" className="animate-pulse">
      <div className="h-9 w-56 rounded-lg bg-line" />
      <div className="h-64 rounded-xl bg-white border border-line mt-8" />
    </div>
  )
}
