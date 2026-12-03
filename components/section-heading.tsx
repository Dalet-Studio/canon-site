import { cn } from '@/lib/utils'

export function SectionHeading({
  label,
  title,
  description,
  align = 'left',
  accent = 'brand',
  className,
}: {
  label?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  accent?: 'brand' | 'brand-3'
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      {label && (
        <span
          className={cn(
            'text-xs font-medium uppercase tracking-[0.18em]',
            accent === 'brand-3' ? 'text-brand-3' : 'text-brand',
          )}
        >
          {label}
        </span>
      )}
      <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'max-w-2xl text-pretty leading-relaxed text-muted-foreground',
            align === 'center' && 'mx-auto',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
