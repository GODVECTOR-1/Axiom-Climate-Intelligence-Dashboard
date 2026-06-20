'use client'

// Decorative migrating birds drifting across the atmospheric backdrop.
const flock = [
  { top: '14%', size: 26, dur: 46, delay: 0 },
  { top: '22%', size: 18, dur: 58, delay: 8 },
  { top: '9%', size: 22, dur: 52, delay: 18 },
  { top: '30%', size: 14, dur: 64, delay: 26 },
]

function Gull({ size }: { size: number }) {
  return (
    <svg width={size} height={size * 0.4} viewBox="0 0 40 16" fill="none" aria-hidden="true">
      <path
        d="M2 12 C8 4 16 4 20 9 C24 4 32 4 38 12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

export function Birds() {
  return (
    <div aria-hidden="true">
      {flock.map((b, i) => (
        <span
          key={i}
          className="bird"
          style={{ top: b.top, animationDuration: `${b.dur}s`, animationDelay: `${b.delay}s` }}
        >
          <Gull size={b.size} />
        </span>
      ))}
    </div>
  )
}
