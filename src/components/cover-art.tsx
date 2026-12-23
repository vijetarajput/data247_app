import type { ModuleSlug } from '@/lib/modules'

/* Drawn in code, so covers load with the page and stay sharp at any size. */

/** Two tables, with the matching rows joined. */
function SqlArt() {
  const rows = [0, 1, 2, 3]
  return (
    <>
      <g transform="translate(20 26)">
        <rect width="98" height="128" rx="10" fill="#fff" />
        <path d="M0 10A10 10 0 0 1 10 0h78a10 10 0 0 1 10 10v18H0z" fill="#0f1b3a" />
        <rect x="12" y="11" width="40" height="7" rx="3.5" fill="#fff" />
        {rows.map((i) => (
          <g key={i} transform={`translate(0 ${28 + i * 25})`}>
            {i === 1 && <rect width="98" height="25" fill="#ffd9c4" />}
            <rect
              x="12"
              y="9"
              width="18"
              height="7"
              rx="3.5"
              fill={i === 1 ? '#ff7f3f' : '#a9bdf2'}
            />
            <rect x="38" y="9" width={i % 2 ? 46 : 36} height="7" rx="3.5" fill="#d5dff8" />
          </g>
        ))}
      </g>
      <g transform="translate(164 52)">
        <rect width="98" height="128" rx="10" fill="#fff" />
        <path d="M0 10A10 10 0 0 1 10 0h78a10 10 0 0 1 10 10v18H0z" fill="#0f1b3a" />
        <rect x="12" y="11" width="30" height="7" rx="3.5" fill="#fff" />
        {rows.map((i) => (
          <g key={i} transform={`translate(0 ${28 + i * 25})`}>
            {i === 2 && <rect width="98" height="25" fill="#ffd9c4" />}
            <rect
              x="12"
              y="9"
              width="18"
              height="7"
              rx="3.5"
              fill={i === 2 ? '#ff7f3f' : '#a9bdf2'}
            />
            <rect x="38" y="9" width={i % 2 ? 34 : 46} height="7" rx="3.5" fill="#d5dff8" />
          </g>
        ))}
      </g>
      <path d="M118 91.500h16c20 0 10 51 30 51" fill="none" stroke="#ff7f3f" strokeWidth="5" />
      <circle cx="118" cy="91.5" r="6" fill="#ff7f3f" stroke="#fff" strokeWidth="3" />
      <circle cx="164" cy="142.5" r="6" fill="#ff7f3f" stroke="#fff" strokeWidth="3" />
    </>
  )
}

/** An editor window, and the chart its code draws. */
function PythonArt() {
  const lines = [
    { x: 0, w: 26, c: '#ff9c6b' },
    { x: 32, w: 52, c: '#cfc6ff' },
    { x: 14, w: 40, c: '#8fd6ff' },
    { x: 28, w: 58, c: '#cfc6ff' },
    { x: 28, w: 34, c: '#ffd36b' },
    { x: 14, w: 48, c: '#8fd6ff' },
  ]
  return (
    <>
      <rect x="16" y="24" width="176" height="160" rx="12" fill="#1b1440" />
      <circle cx="33" cy="40" r="4" fill="#ff7f3f" />
      <circle cx="47" cy="40" r="4" fill="#ffc53a" />
      <circle cx="61" cy="40" r="4" fill="#58c995" />
      {lines.map((l, i) => (
        <rect
          key={i}
          x={32 + l.x}
          y={i === 0 ? 60 : 60 + (i - 1) * 19}
          width={l.w}
          height="8"
          rx="4"
          fill={l.c}
        />
      ))}
      <g transform="translate(146 74)">
        <rect width="122" height="92" rx="10" fill="#fff" />
        <path d="M14 14v64h94" fill="none" stroke="#c9c1f2" strokeWidth="3" strokeLinecap="round" />
        <path d="M20 68 104 22" stroke="#ff7f3f" strokeWidth="4" strokeLinecap="round" />
        {[
          [28, 58],
          [40, 66],
          [50, 46],
          [62, 52],
          [72, 32],
          [84, 42],
          [96, 20],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="5" fill="#6547d9" />
        ))}
      </g>
    </>
  )
}

/** A sheet with a selected range and its bars. */
function ExcelArt() {
  const values = [34, 48, 26, 56, 42]
  return (
    <>
      <rect x="18" y="22" width="244" height="170" rx="12" fill="#fff" />
      <path d="M18 34a12 12 0 0 1 12-12h220a12 12 0 0 1 12 12v16H18z" fill="#07432c" />
      <rect x="32" y="32" width="20" height="8" rx="4" fill="#ff9c6b" />
      <rect x="60" y="32" width="96" height="8" rx="4" fill="#9fd9bf" />
      <path
        d="M18 76h244M18 102h244M18 128h244M18 154h244M18 180h244M48 50v142M110 50v142M172 50v142"
        stroke="#cfe6db"
        strokeWidth="2"
      />
      {values.map((v, i) => (
        <g key={v} transform={`translate(0 ${50 + i * 26})`}>
          <rect x="28" y="9" width="10" height="8" rx="3" fill="#a5cdb9" />
          <rect x="58" y="9" width={i % 2 ? 30 : 40} height="8" rx="4" fill="#bcdccd" />
          <rect x="172" y="5" width={v * 1.45} height="16" fill="#58c995" />
        </g>
      ))}
      <rect
        x="110"
        y="76"
        width="62"
        height="78"
        fill="#ff7f3f"
        fillOpacity=".16"
        stroke="#ff7f3f"
        strokeWidth="4"
      />
      <rect x="167" y="149" width="10" height="10" fill="#ff7f3f" stroke="#fff" strokeWidth="2" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x="122"
          y={59 + i * 26}
          width={i % 2 ? 26 : 36}
          height="8"
          rx="4"
          fill="#5b9c7f"
        />
      ))}
    </>
  )
}

/** A report page: a donut, a trend and rising columns. */
function PowerBiArt() {
  return (
    <>
      <rect x="18" y="26" width="106" height="82" rx="12" fill="#fff" />
      <circle cx="71" cy="67" r="24" fill="none" stroke="#ffe3a0" strokeWidth="14" />
      <circle
        cx="71"
        cy="67"
        r="24"
        fill="none"
        stroke="#16264f"
        strokeWidth="14"
        pathLength="100"
        strokeDasharray="62 38"
        transform="rotate(-90 71 67)"
      />
      <rect x="18" y="118" width="106" height="74" rx="12" fill="#16264f" />
      <path
        d="M32 166l20-16 18 9 18-24 22 6"
        fill="none"
        stroke="#ff7f3f"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="134" y="26" width="130" height="166" rx="12" fill="#fff" />
      <rect x="148" y="42" width="52" height="8" rx="4" fill="#16264f" />
      <rect x="148" y="56" width="34" height="7" rx="3.5" fill="#cdd4e4" />
      {[34, 52, 46, 74, 96].map((h, i) => (
        <rect
          key={h}
          x={148 + i * 21}
          y={180 - h}
          width="15"
          height={h}
          rx="3"
          fill={i === 4 ? '#ff7f3f' : i % 2 ? '#e0a000' : '#ffc53a'}
        />
      ))}
    </>
  )
}

const ART: Record<ModuleSlug, () => React.ReactNode> = {
  sql: SqlArt,
  python: PythonArt,
  excel: ExcelArt,
  'power-bi': PowerBiArt,
}

/** Decorative picture for a module. The bottom edge is meant to be cropped by its cover. */
export function CoverArt({ slug, className = '' }: { slug: ModuleSlug; className?: string }) {
  const Art = ART[slug]
  return (
    <svg viewBox="0 0 280 180" aria-hidden="true" className={className}>
      <Art />
    </svg>
  )
}
