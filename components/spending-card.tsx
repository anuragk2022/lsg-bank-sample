'use client'

import * as D from '@/lib/data'
import { Card } from '@/components/ui'

const fmt0 = (v: number) => D.fmt(v, { maximumFractionDigits: 0 })

/* Spending this month: total, the overspend first, then one meter per budget. */
export function SpendingCard({ onEditBudgets }: { onEditBudgets?: () => void }) {
  const total = D.categories.reduce((s, c) => s + c.value, 0)
  const over = D.budgets.filter((b) => b.spent > b.limit)
  return (
    <Card
      title="Spending this month"
      className="spend-card"
      action={<button className="link sm" onClick={onEditBudgets}>Edit budgets</button>}
    >
      <div className="spend-body">
        <div className="spend-total">
          <strong>{fmt0(total)}</strong>
          <span>spent across {D.categories.length} categories</span>
        </div>
        {over.map((b) => (
          <div className="spend-alert" key={b.name} role="status">
            <i aria-hidden="true" />
            <span><b>{b.name}</b> is {fmt0(b.spent - b.limit)} over its {fmt0(b.limit)} budget</span>
          </div>
        ))}
        <ul className="spend-meters">
          {D.budgets.map((b) => {
            const isOver = b.spent > b.limit
            return (
              <li key={b.name} className={isOver ? 'over' : ''}>
                <span className="nm">{b.name}</span>
                <div className="track" role="meter" aria-label={`${b.name} budget used`} aria-valuemin={0} aria-valuemax={b.limit} aria-valuenow={b.spent}>
                  <div className="fill" style={{ width: `${Math.min(b.spent / b.limit, 1) * 100}%` }} />
                </div>
                <span className="amt">{fmt0(b.spent)} <small>/ {fmt0(b.limit)}</small></span>
              </li>
            )
          })}
        </ul>
      </div>
    </Card>
  )
}
