'use client'

import Link from 'next/link'
import React, { useMemo, useState } from 'react'
import {
  Calendar,
  FileText,
  HeartHandshake,
  Image,
  LayoutDashboard,
  Settings,
  Users,
  UsersRound,
  Video,
} from 'lucide-react'

import { DashboardBanner } from './DashboardBanner'
import type { DashboardCardProps } from './DashboardCard'
import { DashboardSection } from './DashboardSection'

export interface SerializedSection {
  id: string
  title: string
  columns: 2 | 3 | 4
  items: Array<DashboardCardProps & { key: string }>
}

export interface DashboardStatItem {
  key: string
  label: string
  value: number
  hint: string
  href: string
  tone: 'blue' | 'globe' | 'flame' | 'red'
  icon: 'video' | 'calendar' | 'ministries' | 'prayer'
}

export interface RecentUpdateItem {
  id: string
  title: string
  type: 'Sermon' | 'Event'
  href: string
  dateLabel: string
}

export interface DashboardClientWorkspaceProps {
  greeting: string
  displayName?: string | null
  localeLabel: string
  userRole: string
  adminRoute: string
  dbError: boolean
  stats: DashboardStatItem[]
  sections: SerializedSection[]
  recentUpdates: RecentUpdateItem[]
  mobileLinks: {
    contentHref: string
    mediaHref: string
    peopleHref: string
    settingsHref: string
  }
}

export const DashboardClientWorkspace: React.FC<DashboardClientWorkspaceProps> = ({
  greeting,
  displayName,
  localeLabel,
  userRole,
  adminRoute,
  dbError,
  stats,
  sections,
  recentUpdates,
  mobileLinks,
}) => {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return sections
    return sections
      .map((sec) => ({
        ...sec,
        items: sec.items.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q) ||
            sec.title.toLowerCase().includes(q),
        ),
      }))
      .filter((sec) => sec.items.length > 0)
  }, [sections, searchQuery])

  const renderStatIcon = (icon: DashboardStatItem['icon']) => {
    switch (icon) {
      case 'video':
        return <Video size={16} color="#3086BA" aria-hidden="true" />
      case 'calendar':
        return <Calendar size={16} color="#ED8D37" aria-hidden="true" />
      case 'ministries':
        return <UsersRound size={16} color="#0B5190" aria-hidden="true" />
      case 'prayer':
        return <HeartHandshake size={16} color="#ED2027" aria-hidden="true" />
    }
  }

  return (
    <div className="scc-dashboard">
      <DashboardBanner
        greeting={greeting}
        displayName={displayName}
        localeLabel={localeLabel}
        userRole={userRole}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {dbError && (
        <div role="alert" className="scc-alert">
          Some live database metrics could not be loaded. All workspace links below remain active.
        </div>
      )}

      {/* Live KPI Summary Row */}
      {stats.length > 0 && !searchQuery && (
        <div className="scc-stats-grid" aria-label="Ministry overview statistics">
          {stats.map((stat) => (
            <Link key={stat.key} href={stat.href} className={`scc-stat-card scc-stat-card--${stat.tone}`}>
              <div className="scc-stat-card__top">
                <span className="scc-stat-card__label">{stat.label}</span>
                {renderStatIcon(stat.icon)}
              </div>
              <div className={`scc-stat-card__value scc-stat-card__value--${stat.tone}`}>
                {stat.value.toLocaleString()}
              </div>
              <span className="scc-stat-card__hint">{stat.hint}</span>
            </Link>
          ))}
        </div>
      )}

      {/* Filtered Workspace Sections */}
      {filteredSections.length === 0 ? (
        <div className="scc-empty-state">
          <p>
            No CMS workspace matched <strong>&ldquo;{searchQuery}&rdquo;</strong>.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="scc-empty-state__btn"
          >
            Reset search
          </button>
        </div>
      ) : (
        filteredSections.map((section) => (
          <DashboardSection
            key={section.id}
            id={section.id}
            title={section.title}
            items={section.items}
            columns={section.columns}
          />
        ))
      )}

      {/* Recent Content Activity */}
      {!searchQuery && (
        <section className="scc-recent" aria-labelledby="section-recent">
          <h2 id="section-recent" className="scc-section__title">
            Recent Content Updates
          </h2>
          {recentUpdates.length === 0 ? (
            <p className="scc-card__desc">No recent sermon or event updates yet.</p>
          ) : (
            <ul className="scc-recent__list">
              {recentUpdates.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className="scc-recent__item">
                    <span className="scc-recent__meta">
                      <span className="scc-recent__badge">{item.type}</span>
                      <span className="scc-recent__title">{item.title}</span>
                    </span>
                    <span className="scc-recent__date">{item.dateLabel}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      <footer className="scc-dashboard__footer">
        <span>SUCCESS CHAPEL • ADMINISTRATION</span>
        <span>WWW.SUCCESSCHAPEL.OR.TZ</span>
      </footer>

      {/* Mobile-First Bottom Quick-Nav Bar (visible on <=768px matching mockup) */}
      <nav className="scc-mobile-tabbar" aria-label="Quick admin navigation">
        <Link href={adminRoute} className="scc-mobile-tabbar__item scc-mobile-tabbar__item--active">
          <LayoutDashboard size={18} aria-hidden="true" />
          <span>Dashboard</span>
        </Link>
        <Link href={mobileLinks.contentHref} className="scc-mobile-tabbar__item">
          <FileText size={18} aria-hidden="true" />
          <span>Content</span>
        </Link>
        <Link href={mobileLinks.mediaHref} className="scc-mobile-tabbar__item">
          <Image size={18} aria-hidden="true" />
          <span>Media</span>
        </Link>
        <Link href={mobileLinks.peopleHref} className="scc-mobile-tabbar__item">
          <Users size={18} aria-hidden="true" />
          <span>People</span>
        </Link>
        <Link href={mobileLinks.settingsHref} className="scc-mobile-tabbar__item">
          <Settings size={18} aria-hidden="true" />
          <span>Settings</span>
        </Link>
      </nav>
    </div>
  )
}
