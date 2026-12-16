'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import { useRouter } from 'next/navigation'
import * as D from '@/lib/data'
import { Icon, Card, Delta, Segmented, Progress, Avatar, Sparkline, Donut, Toggle, LineChart } from '@/components/ui'
import {
  Page, Section, HeroStats, Stat, sparkOf, MerchantIcon, TxRow, TxList, BillList, CategoryBreakdown,
  BankCard, Tabs, Modal, Toast, Empty, Bars, Ring, Tips, whole, total,
} from '@/components/shared'
import { PromoCard } from '@/components/promo-card'
import { QuickActions } from '@/components/quick-actions'
import { AccountCard } from '@/components/account-card'
import { SpendingCard } from '@/components/spending-card'

const { fmt } = D

const netWorthRanges = {
  '7D': { data: D.balanceTrend.slice(-7), period: 'past week' },
  '30D': { data: D.balanceTrend, period: 'past month' },
  '1Y': { data: D.balanceTrendYear, period: 'past year' },
}
type NetWorthRange = keyof typeof netWorthRanges

function NetWorthCard() {
  const [range, setRange] = useState<NetWorthRange>('30D')
  const { data, period } = netWorthRanges[range]
  const first = data[0].value, last = data[data.length - 1].value
  const change = last - first
  return (
    <Card title="Net worth" action={<Segmented options={Object.keys(netWorthRanges)} value={range} onChange={(v) => setRange(v as NetWorthRange)} />}>
      <div className="chart-kpi">
        <h2 className={`money ${change >= 0 ? 'pos' : 'neg'}`}>{change >= 0 ? '+' : '−'}{fmt(Math.abs(change))}</h2>
        <Delta value={+((change / first) * 100).toFixed(1)} />
        <span className="muted">{period}</span>
      </div>
      <LineChart data={data} series={[{ key: 'value', color: 'var(--brand)', label: 'Net worth' }]} height={220} />
    </Card>
  )
}

/* =====================================================================
   1. Overview
   ===================================================================== */
export default function OverviewPage() {
  const router = useRouter()
  const go = (p: string) => router.push(p === 'overview' ? '/' : `/${p}`)
  const [acct, setAcct] = useState('chk')
  return (
    <Page id="overview" eyebrow={`Good morning, ${D.user.name.split(' ')[0]}`} title={fmt(total)} subtitle={<><Delta value={4.2} /> this month · total balance across {D.accounts.length} accounts</>}
      actions={<><button className="btn glass" onClick={() => go('payments')}><Icon name="arrowDown" size={15} />Request payment</button><button className="btn soft" onClick={() => go('payments')}><Icon name="arrowUp" size={15} />Send money</button></>}>

      {/* 1 · Accounts */}
      <div className="grid acct-split">
        <Card title="Accounts" action={<button className="link sm" onClick={() => go('accounts')}>View all</button>}>
          <div className="grid acct-tiles">
            {D.accounts.filter((a) => a.id !== 'cc').map((a) => (
              <AccountCard key={a.id} account={a} selected={acct === a.id} onSelect={() => setAcct(a.id)} />
            ))}
          </div>
        </Card>
        <PromoCard onLearnMore={() => go('accounts')} />
      </div>

      {/* 2 · Quick actions */}
      <QuickActions onSelect={go} />

      {/* 3 · Money at a glance */}
      <div className="grid main-split">
        <NetWorthCard />
        <SpendingCard onEditBudgets={() => go('investments')} />
      </div>

      {/* 4 · Activity */}
      <div className="grid main-split">
        <Card title="Recent activity" action={<button className="link sm" onClick={() => go('transactions')}>View all</button>}>
          <TxList items={D.transactions.slice(0, 5)} />
        </Card>
        <Card title="Upcoming payments" action={<button className="link sm" onClick={() => go('payments')}>Manage</button>}>
          <BillList />
        </Card>
      </div>
    </Page>
  )
}
