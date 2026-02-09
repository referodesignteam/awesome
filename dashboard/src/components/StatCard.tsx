import type { ReactNode } from 'react'

export type StatCardProps = {
  label: string
  value: string
  delta?: {
    value: string
    direction: 'up' | 'down'
    label?: string
  }
  icon?: ReactNode
}

export function StatCard({ label, value, delta, icon }: StatCardProps) {
  const deltaTone =
    delta?.direction === 'up'
      ? 'statDelta statDeltaUp'
      : delta?.direction === 'down'
        ? 'statDelta statDeltaDown'
        : 'statDelta'

  return (
    <section className="statCard" aria-label={label}>
      <div className="statTop">
        <div className="statMeta">
          <div className="statLabel">{label}</div>
          <div className="statValue">{value}</div>
        </div>
        {icon ? <div className="statIcon">{icon}</div> : null}
      </div>
      {delta ? (
        <div className="statBottom">
          <span className={deltaTone}>
            {delta.direction === 'up' ? '▲' : '▼'} {delta.value}
          </span>
          <span className="statDeltaLabel">{delta.label ?? 'vs last period'}</span>
        </div>
      ) : null}
    </section>
  )
}

