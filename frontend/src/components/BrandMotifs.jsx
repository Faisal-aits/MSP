export function LabelBar({ dark = false, className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`block h-[2px] w-7 ${dark ? 'bg-[#C9A464]' : 'bg-[#9A7A3F]'} ${className}`}
    />
  )
}

export function SectionLabel({ children, dark = false, className = '' }) {
  return (
    <div className={className}>
      <LabelBar dark={dark} className="mb-2.5" />
      <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${dark ? 'text-[#C9A464]' : 'text-[#9A7A3F]'}`}>
        {children}
      </p>
    </div>
  )
}

export function BrokenCircle({ size = 24, dark = false, className = '' }) {
  const stroke = dark ? '#C9A464' : '#9A7A3F'
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M19.5 7.5A9 9 0 1 0 20.5 14"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function BrokenCircleDivider({ dark = false, className = '' }) {
  const line = dark ? 'bg-white/15' : 'bg-[#E2E2E2]'
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <BrokenCircle size={18} dark={dark} />
      <span className={`h-px flex-1 ${line}`} />
    </div>
  )
}
