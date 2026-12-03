export function ComingSoonBadge({
  label,
  accent = 'one',
}: {
  label: string
  accent?: 'one' | 'brand-3'
}) {
  const accentVar = accent === 'brand-3' ? '--brand-3' : '--one'
  const accentText = accent === 'brand-3' ? 'text-brand-3' : 'text-one'
  const accentBorder = accent === 'brand-3' ? 'border-brand-3/40' : 'border-one/40'
  const accentBg = accent === 'brand-3' ? 'bg-brand-3/10' : 'bg-one/10'
  const dotBg = accent === 'brand-3' ? 'bg-brand-3' : 'bg-one'

  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] ${accentBorder} ${accentBg} ${accentText}`}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full ${dotBg}`}
        style={{
          boxShadow: `0 0 8px 2px color-mix(in oklab, var(${accentVar}) 60%, transparent)`,
        }}
      />
      {label}
    </span>
  )
}
