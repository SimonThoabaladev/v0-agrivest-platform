'use client'

import { useState, useRef, useLayoutEffect } from 'react'
import { cn } from '@/lib/utils'

interface ReadMoreProps {
  text: string
  /** Number of lines to show when collapsed. Defaults to 3. */
  lines?: number
  className?: string
}

const clampClasses: Record<number, string> = {
  1: 'line-clamp-1',
  2: 'line-clamp-2',
  3: 'line-clamp-3',
  4: 'line-clamp-4',
  5: 'line-clamp-5',
}

export function ReadMore({ text, lines = 3, className }: ReadMoreProps) {
  const [expanded, setExpanded] = useState(false)
  const [isClamped, setIsClamped] = useState(false)
  const textRef = useRef<HTMLParagraphElement>(null)

  useLayoutEffect(() => {
    const el = textRef.current
    if (!el) return
    // Detect whether the text actually overflows the clamped height
    setIsClamped(el.scrollHeight > el.clientHeight + 1)
  }, [text, lines])

  return (
    <div className={className}>
      <p
        ref={textRef}
        className={cn(
          'text-sm text-muted-foreground leading-relaxed',
          !expanded && (clampClasses[lines] ?? 'line-clamp-3'),
        )}
      >
        {text}
      </p>
      {(isClamped || expanded) && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-1 text-sm font-medium text-primary hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          aria-expanded={expanded}
        >
          {expanded ? 'Read less' : 'Read more'}
        </button>
      )}
    </div>
  )
}
