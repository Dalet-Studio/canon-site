'use client'

import { cn } from '@/lib/utils'

export function Video({
  src,
  poster,
  title,
  className,
  autoPlay = false,
}: {
  src: string
  poster: string
  title: string
  className?: string
  autoPlay?: boolean
}) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl border border-border bg-card/60 shadow-2xl shadow-background/60',
        className,
      )}
    >
      <video
        src={src}
        poster={poster}
        controls
        playsInline
        preload="none"
        autoPlay={autoPlay}
        aria-label={title}
        className="aspect-video w-full bg-background"
      />
    </div>
  )
}
