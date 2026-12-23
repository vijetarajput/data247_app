export const INPUT_CLASS =
  'w-full border border-[#c5c5d3] focus:border-[#0051d5] focus:ring-1 focus:ring-[#0051d5] rounded-lg px-3 py-2.5 text-sm focus:outline-none bg-white placeholder-[#757682]'

export function SubmitButton({ busy, children }: { busy: boolean; children: string }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="w-full bg-[#00236f] text-white font-semibold text-sm py-3 rounded-lg hover:bg-[#1e3a8a] transition-colors disabled:opacity-70"
    >
      {busy ? 'Please wait…' : children}
    </button>
  )
}

export function FormError({ message }: { message: string }) {
  if (!message) return null
  return (
    <p role="alert" className="text-[#ba1a1a] text-xs">
      {message}
    </p>
  )
}
