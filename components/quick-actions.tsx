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
    setEdges({ start: el.scrollLeft <= 1, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1 })
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  const scroll = (dir: 1 | -1) => {
    const el = track.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <Section
      title="Quick actions"
      action={
        <div className="qa-head">
          <button className="link sm">Customise</button>
          <div className="qa-arrows">
            <button className="qa-arrow" aria-label="Previous actions" disabled={edges.start} onClick={() => scroll(-1)}>
              <span className="qa-arrow-flip"><Icon name="chevron" size={16} /></span>
            </button>
            <button className="qa-arrow" aria-label="Next actions" disabled={edges.end} onClick={() => scroll(1)}>
              <Icon name="chevron" size={16} />
            </button>
          </div>
        </div>
      }
    >
      <div className="qa-track" ref={track} onScroll={update}>
        {quickActions.map(([i, l, p]) => (
          <button key={l} className="qa" style={{ '--qa': qaHue[l] ?? '#e5484d' } as CSSProperties} onClick={() => onSelect?.(p)}><span><Icon name={i} size={18} /></span>{l}</button>
        ))}
      </div>
    </Section>
  )
}
