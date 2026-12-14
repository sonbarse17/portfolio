import Link from 'next/link'
import { site } from '@/content/site'

export function SiteWordmark() {
  return (
    <Link href="/" className="site-wordmark" prefetch={false} aria-label={site.name}>
      <span className="wordmark-prefix" aria-hidden="true">
        ~/
      </span>
      <span className="wordmark-name">sushant-sonbarse</span>
      <span className="wordmark-cursor" aria-hidden="true">
        ▌
      </span>
    </Link>
  )
}
