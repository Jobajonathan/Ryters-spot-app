'use client'

import Link from 'next/link'
import type { ComponentProps } from 'react'
import { track, type AnalyticsEvent } from '@/lib/analytics'

type Props = ComponentProps<typeof Link> & { event: AnalyticsEvent }

/** A Next.js Link that sends one GA4 event on click. Navigation is never blocked. */
export default function TrackedLink({ event, onClick, ...rest }: Props) {
  return (
    <Link
      {...rest}
      onClick={(e) => {
        track(event)
        onClick?.(e)
      }}
    />
  )
}
