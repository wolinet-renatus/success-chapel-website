import React from 'react'
import { DashboardCard, type DashboardCardProps } from './DashboardCard'

export interface DashboardSectionProps {
  id: string
  title: string
  items: Array<DashboardCardProps & { key: string }>
  columns?: 2 | 3 | 4
}

export const DashboardSection: React.FC<DashboardSectionProps> = ({
  id,
  title,
  items,
  columns = 3,
}) => {
  if (items.length === 0) return null

  const colClass =
    columns === 4
      ? ' scc-card-grid--four'
      : columns === 2
        ? ' scc-card-grid--two'
        : ''

  return (
    <section className="scc-section" aria-labelledby={`section-${id}`}>
      <h2 id={`section-${id}`} className="scc-section__title">
        {title}
      </h2>
      <div className={`scc-card-grid${colClass}`}>
        {items.map(({ key, ...cardProps }) => (
          <DashboardCard key={key} {...cardProps} />
        ))}
      </div>
    </section>
  )
}
