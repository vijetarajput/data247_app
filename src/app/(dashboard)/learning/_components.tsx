export function Icon({ name, className = '' }: { name: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`material-symbols-outlined ${className}`}>
      {name}
    </span>
  )
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  const pct = Math.min(100, Math.max(0, Math.round(value)))
  return (
    <div
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className="w-full h-1.5 bg-[#e2e7ff] rounded-full overflow-hidden"
    >
      <div className="h-full bg-[#0051d5] rounded-full transition-all" style={{ width: `${pct}%` }} />
    </div>
  )
}

export function ComingSoonBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#fff3e0] text-[#e65100] whitespace-nowrap ${className}`}
    >
      Coming Soon
    </span>
  )
}

export function DemoNote() {
  return (
    <p className="text-[11px] text-[#757682] mt-6">
      Demo content — progress is saved in this browser only.
    </p>
  )
}
