export function Logo({ label = 'Canon Platform' }: { label?: string }) {
  return (
    <span className="flex items-center gap-2">
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
        <path
          d="M12 2.5 20.5 7v10L12 21.5 3.5 17V7L12 2.5Z"
          fill="none"
          stroke="var(--brand)"
          strokeWidth="1.4"
        />
        <path d="M12 7.5 16.5 10v5L12 17.5 7.5 15v-5L12 7.5Z" fill="var(--brand-2)" opacity="0.55" />
        <circle cx="12" cy="12" r="1.7" fill="var(--foreground)" />
      </svg>
      <span className="text-base font-semibold tracking-tight">{label}</span>
    </span>
  )
}
