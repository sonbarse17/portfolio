'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

const SELECTOR = [
  '.editorial-home > section:not(.editorial-masthead)',
  '.editorial-project',
  '.editorial-role',
  '.work-group',
  '.work-profile',
  '.work-list > li',
  '.catalog-section',
  '.catalog-list > li',
  '.resume-section',
].join(', ')

export function ScrollReveal() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.getElementById('content')
    if (!root || root.querySelector('.engineering-studio')) return

    const targets = Array.from(root.querySelectorAll<HTMLElement>(SELECTOR))
    const cutoff = window.innerHeight * 0.94
    const pending: HTMLElement[] = []

    targets.forEach((el) => {
      el.removeAttribute('data-reveal')
      el.style.removeProperty('--reveal-delay')
      if (el.getBoundingClientRect().top > cutoff) {
        el.setAttribute('data-reveal', 'pending')
        pending.push(el)
      }
    })

    if (!pending.length) return

    const staggerSiblings = (el: HTMLElement) => {
      const parent = el.parentElement
      if (!parent) return 0
      const index = Array.from(parent.children).indexOf(el)
      return Math.min(Math.max(index, 0), 5) * 45
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          const isListItem = el.matches(
            '.editorial-project, .editorial-role, .work-profile, .work-list > li, .catalog-list > li'
          )
          if (isListItem) {
            const delay = staggerSiblings(el)
            if (delay > 0) el.style.setProperty('--reveal-delay', `${delay}ms`)
          }
          el.setAttribute('data-reveal', 'visible')
          observer.unobserve(el)
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -32px 0px' }
    )

    pending.forEach((el) => observer.observe(el))

    return () => {
      observer.disconnect()
      pending.forEach((el) => {
        el.removeAttribute('data-reveal')
        el.style.removeProperty('--reveal-delay')
      })
    }
  }, [pathname])

  return null
}
