'use client'

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { Icon } from '@/components/ui'
import { Section } from '@/components/shared'

const qaHue: Record<string, string> = {}
const quickActions = [
  ['plus', 'Add money', 'payments'], ['swap', 'Transfer', 'payments'], ['list', 'Statements', 'accounts'],
  ['card', 'Pay card', 'cards'], ['lock', 'Freeze card', 'cards'], ['receipt', 'Pay bills', 'payments'],
  ['globe', 'Send abroad', 'payments'], ['phone', 'Mobile top-up', 'payments'], ['chart', 'Invest', 'investments'],
]

export function QuickActions({ onSelect }: { onSelect?: (page: string) => void }) {
  const track = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 })
  }, [])

  useEffect(() => {
    update()
    const el = track.current
    if (!el) return
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [update])

  const page = (dir: 1 | -1) => {
    const el = track.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  const nav = (
    <div className="qa-nav">
      <button className="link sm">Customise</button>
      <button className="icon-btn light qa-arrow prev" aria-label="Previous quick actions" disabled={edges.start} onClick={() => page(-1)}><Icon name="chevron" size={16} /></button>
      <button className="icon-btn light qa-arrow" aria-label="Next quick actions" disabled={edges.end} onClick={() => page(1)}><Icon name="chevron" size={16} /></button>
    </div>
  )

  return (
    <Section title="Quick actions" action={nav}>
      <div className="qa-carousel" ref={track} onScroll={update} role="group" aria-roledescription="carousel" aria-label="Quick actions">
        {quickActions.map(([i, l, p]) => (
          <button key={l} className="qa" style={{ '--qa': qaHue[l] ?? '#e5484d' } as CSSProperties} onClick={() => onSelect?.(p)}><span><Icon name={i} size={18} /></span>{l}</button>
        ))}
      </div>
    </Section>
  )
}
