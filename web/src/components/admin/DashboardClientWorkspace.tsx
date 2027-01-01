'use client'

import { useNav } from '@payloadcms/ui'
import Link from 'next/link'
import React, { useMemo, useState } from 'react'
import {
  Building2,
  Calendar,
  ChevronRight,
  Eye,
  FileText,
  FolderOpen,
  Globe,
  HeartHandshake,
  Image,
  LayoutDashboard,
  Plus,
  Radio,
  Search,
  Settings,
  Smartphone,
  Sparkles,
  Users,
  UsersRound,
  Video,
  Wallet,
  X,
} from 'lucide-react'

import { DashboardCard, type DashboardCardProps } from './DashboardCard'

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
  tone: 'blue' | 'emerald' | 'violet' | 'amber' | 'red'
  icon: 'video' | 'calendar' | 'ministries' | 'prayer'
}

export interface RecentUpdateItem {
  id: string
  title: string
  action: string
  collectionLabel: string
  statusLabel: string
  statusTone: 'completed' | 'scheduled' | 'active'
  href: string
  dateLabel: string
}

export interface BranchSummaryItem {
  id: string
  name: string
  city: string
  status: string
  progressPct: number
  href: string
}

export interface InsightItem {
  key: string
  title: string
  subtitle: string
  href: string
  tone: 'emerald' | 'violet' | 'amber' | 'blue'
  icon: 'radio' | 'video' | 'calendar' | 'prayer' | 'giving'
}

export interface VisitorAnalyticsData {
  totalViews: number
  last30Views: number
  last7Views: number
  last7Unique: number
  todayViews: number
  todayUnique: number
  topPages: Array<{ path: string; views: number }>
  deviceCounts: { mobile: number; desktop: number; tablet: number }
  localeCounts: { en: number; sw: number }
  dailyTrend: Array<{ label: string; views: number }>
  manageHref: string
}

export interface DashboardClientWorkspaceProps {
  greeting: string
  displayName?: string | null
  localeLabel: string
  userRole: string
  todayLabel: string
  adminRoute: string
  dbError: boolean
  stats: DashboardStatItem[]
  insights: InsightItem[]
  sections: SerializedSection[]
  recentUpdates: RecentUpdateItem[]
  branches: BranchSummaryItem[]
  visitorAnalytics?: VisitorAnalyticsData | null
  quickCreateLinks: Array<{ label: string; href: string }>
  mobileLinks: {
    contentHref: string
    mediaHref: string
    peopleHref: string
    settingsHref: string
  }
}

function Sparkline({ color }: { color: string }) {
  return (
    <svg width="56" height="22" viewBox="0 0 56 22" fill="none" aria-hidden="true">
      <path
        d="M2 18L13 15L22 16.5L32 10L42 11.5L54 3"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export const DashboardClientWorkspace: React.FC<DashboardClientWorkspaceProps> = ({
  displayName,
  localeLabel,
  userRole,
  todayLabel,
  adminRoute,
  dbError,
  stats,
  insights,
  sections,
  recentUpdates,
  branches,
  visitorAnalytics,
  quickCreateLinks,
  mobileLinks,
}) => {
  const { hydrated, setNavOpen } = useNav()
  React.useEffect(() => {
    if (hydrated && window.matchMedia('(min-width: 1025px)').matches) setNavOpen(true)
  }, [hydrated, setNavOpen])

  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState<string>('all')
  const [createMenuOpen, setCreateMenuOpen] = useState(false)

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const base = activeTab === 'all' ? sections : sections.filter((s) => s.id === activeTab)
    if (!q) return base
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
  }, [sections, searchQuery, activeTab])

  const initials = (displayName || 'SC')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('')

  const renderStatIcon = (icon: DashboardStatItem['icon']) => {
    switch (icon) {
      case 'video':
        return <Video size={16} aria-hidden="true" />
      case 'calendar':
        return <Calendar size={16} aria-hidden="true" />
      case 'ministries':
        return <UsersRound size={16} aria-hidden="true" />
      case 'prayer':
        return <HeartHandshake size={16} aria-hidden="true" />
    }
  }

  const getSparkColor = (tone: DashboardStatItem['tone']) => {
    switch (tone) {
      case 'emerald':
        return '#10B981'
      case 'violet':
        return '#7C3AED'
      case 'amber':
        return '#F59E0B'
      case 'red':
        return '#EF4444'
      default:
        return '#2563EB'
    }
  }

  const renderInsightIcon = (icon: InsightItem['icon']) => {
    switch (icon) {
      case 'radio':
        return <Radio size={16} aria-hidden="true" />
      case 'video':
        return <Video size={16} aria-hidden="true" />
      case 'calendar':
        return <Calendar size={16} aria-hidden="true" />
      case 'giving':
        return <Wallet size={16} aria-hidden="true" />
      default:
        return <HeartHandshake size={16} aria-hidden="true" />
    }
  }

  return (
    <div className="scc-dashboard">
      {/* Top Action Bar (Search + Primary +Create + User Pill) */}
      <div className="scc-topbar">
        <div className="scc-topbar__search">
          <Search size={15} className="scc-topbar__search-icon" aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search sermons, events, collections..."
            aria-label="Search CMS collections and globals"
            className="scc-topbar__search-input"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="scc-topbar__search-clear"
            >
              <X size={14} />
            </button>
          ) : (
            <kbd className="scc-topbar__kbd">⌘K</kbd>
          )}
        </div>

        <div className="scc-topbar__actions">
          <Link
            href={`${adminRoute}/browse-by-folder`}
            className="scc-topbar__icon-btn"
            title="Browse by Folder"
            aria-label="Browse by Folder"
          >
            <FolderOpen size={16} />
          </Link>

          {quickCreateLinks.length > 0 && (
            <div className="scc-create-wrap">
              <button
                type="button"
                onClick={() => setCreateMenuOpen((prev) => !prev)}
                className="scc-topbar__create-btn"
                aria-expanded={createMenuOpen}
              >
                <Plus size={15} aria-hidden="true" />
                <span>Create</span>
              </button>
              {createMenuOpen && (
                <div className="scc-create-menu" role="menu">
                  {quickCreateLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setCreateMenuOpen(false)}
                      className="scc-create-menu__item"
                    >
                      <Plus size={13} aria-hidden="true" />
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="scc-topbar__user" title={`${displayName || 'Staff'} (${userRole})`}>
            <span className="scc-topbar__avatar">{initials}</span>
          </div>
        </div>
      </div>

      {/* Dashboard Overview Header */}
      <header className="scc-overview-head">
        <div>
          <h1 className="scc-overview-head__title">Dashboard Overview</h1>
          <p className="scc-overview-head__subtitle">
            Welcome back{displayName ? `, ${displayName.split(' ')[0]}` : ''} · Manage Success
            Chapel digital ministry
          </p>
        </div>

        <div className="scc-overview-head__meta">
          <span className="scc-date-pill">
            <Calendar size={14} aria-hidden="true" />
            <span>{todayLabel}</span>
          </span>
          <span className="scc-role-pill">
            {localeLabel} · {userRole}
          </span>
        </div>
      </header>

      {dbError && (
        <div role="alert" className="scc-alert">
          Some live database metrics could not be loaded. All workspace links below remain active.
        </div>
      )}

      {/* Row 1: 4 KPI Stat Cards with Sparklines */}
      {stats.length > 0 && !searchQuery && (
        <div className="scc-stats-grid" aria-label="Ministry overview statistics">
          {stats.map((stat) => (
            <Link key={stat.key} href={stat.href} className="scc-kpi-card">
              <div className="scc-kpi-card__head">
                <span className={`scc-kpi-card__icon scc-kpi-card__icon--${stat.tone}`}>
                  {renderStatIcon(stat.icon)}
                </span>
                <span className="scc-kpi-card__label">{stat.label}</span>
              </div>

              <div className="scc-kpi-card__value">{stat.value.toLocaleString()}</div>

              <div className="scc-kpi-card__foot">
                <span className="scc-kpi-card__hint">{stat.hint}</span>
                <Sparkline color={getSparkColor(stat.tone)} />
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Row 2: Main Workspaces Card (Left 65%) + Ministry Insights Card (Right 35%) */}
      <div className="scc-main-grid">
        <section className="scc-panel" aria-label="CMS Workspaces">
          <div className="scc-panel__head">
            <div>
              <h2 className="scc-panel__title">Ministry Workspaces</h2>
              <p className="scc-panel__sub">
                Select any collection or global setting to create, update, and publish
              </p>
            </div>

            {!searchQuery && (
              <div className="scc-tabs" role="tablist" aria-label="Filter workspace groups">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'all'}
                  onClick={() => setActiveTab('all')}
                  className={`scc-tab${activeTab === 'all' ? ' scc-tab--active' : ''}`}
                >
                  All
                </button>
                {sections.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === sec.id}
                    onClick={() => setActiveTab(sec.id)}
                    className={`scc-tab${activeTab === sec.id ? ' scc-tab--active' : ''}`}
                  >
                    {sec.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          {filteredSections.length === 0 ? (
            <div className="scc-empty-state">
              <p>
                No workspace matched <strong>&ldquo;{searchQuery}&rdquo;</strong>.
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
            <div className="scc-workspace-groups">
              {filteredSections.map((sec) => (
                <div key={sec.id} className="scc-workspace-group">
                  <h3 className="scc-workspace-group__title">{sec.title}</h3>
                  <div className="scc-card-grid">
                    {sec.items.map(({ key, ...cardProps }) => (
                      <DashboardCard key={key} {...cardProps} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Right Panel: Ministry Insights (Pastel Tinted Cards) */}
        <aside className="scc-panel" aria-label="Ministry Insights">
          <div className="scc-panel__head">
            <h2 className="scc-panel__title scc-panel__title--icon">
              <Sparkles size={16} color="#2563EB" aria-hidden="true" />
              <span>Ministry Highlights</span>
            </h2>
            <Link href={`${adminRoute}/globals/church-settings`} className="scc-panel__link">
              Settings
            </Link>
          </div>

          <div className="scc-insights-list">
            {insights.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={`scc-insight-card scc-insight-card--${item.tone}`}
              >
                <span className={`scc-insight-card__icon scc-insight-card__icon--${item.tone}`}>
                  {renderInsightIcon(item.icon)}
                </span>
                <span className="scc-insight-card__body">
                  <span className="scc-insight-card__title">{item.title}</span>
                  <span className="scc-insight-card__sub">{item.subtitle}</span>
                </span>
                <ChevronRight size={15} className="scc-insight-card__arrow" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </aside>
      </div>

      {/* Row 3: Recent Activity Table (Left 65%) + Campuses Overview (Right 35%) */}
      {!searchQuery && (
        <div className="scc-main-grid">
          <section className="scc-panel" aria-labelledby="section-recent">
            <div className="scc-panel__head">
              <h2 id="section-recent" className="scc-panel__title">
                Recent Activity
              </h2>
              <Link href={`${adminRoute}/collections/sermons`} className="scc-panel__link">
                View all
              </Link>
            </div>

            {recentUpdates.length === 0 ? (
              <p className="scc-card__desc">No recent sermon or event updates yet.</p>
            ) : (
              <div className="scc-table-wrap">
                <table className="scc-table">
                  <thead>
                    <tr>
                      <th>Content</th>
                      <th>Action</th>
                      <th>Module</th>
                      <th>Updated</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentUpdates.map((row) => (
                      <tr key={row.id}>
                        <td>
                          <Link href={row.href} className="scc-table__title-link">
                            {row.title}
                          </Link>
                        </td>
                        <td className="scc-table__muted">{row.action}</td>
                        <td className="scc-table__muted">{row.collectionLabel}</td>
                        <td className="scc-table__muted">{row.dateLabel}</td>
                        <td>
                          <span className={`scc-status-pill scc-status-pill--${row.statusTone}`}>
                            {row.statusLabel}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className="scc-panel" aria-labelledby="section-branches">
            <div className="scc-panel__head">
              <h2 id="section-branches" className="scc-panel__title">
                Campuses &amp; Branches
              </h2>
              <Link href={`${adminRoute}/collections/church-branches`} className="scc-panel__link">
                View all
              </Link>
            </div>

            {branches.length === 0 ? (
              <p className="scc-card__desc">No church branches configured yet.</p>
            ) : (
              <div className="scc-branch-list">
                {branches.map((branch) => (
                  <Link key={branch.id} href={branch.href} className="scc-branch-row">
                    <span className="scc-branch-row__icon">
                      <Building2 size={15} aria-hidden="true" />
                    </span>
                    <span className="scc-branch-row__info">
                      <span className="scc-branch-row__name">{branch.name}</span>
                      <span className="scc-branch-row__city">{branch.city}</span>
                    </span>
                    <span className="scc-branch-row__meter">
                      <span className="scc-progress-track">
                        <span
                          className="scc-progress-fill"
                          style={{ width: `${branch.progressPct}%` }}
                        />
                      </span>
                      <span className="scc-branch-row__status">{branch.status}</span>
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* Website Visitor Analytics Panel (Real PostgreSQL Data) */}
      {!searchQuery && visitorAnalytics && (
        <section
          id="section-analytics"
          className="scc-panel"
          aria-labelledby="section-analytics-title"
          style={{ marginTop: 16, scrollMarginTop: 24 }}
        >
          <div className="scc-panel__head">
            <div>
              <h2 id="section-analytics-title" className="scc-panel__title scc-panel__title--icon">
                <Eye size={16} color="#0B5190" aria-hidden="true" />
                <span>Website Visitor Analytics</span>
              </h2>
              <p className="scc-panel__sub">
                Live privacy-friendly page views &amp; unique visitors from successchapel.or.tz
              </p>
            </div>
            <Link href={visitorAnalytics.manageHref} className="scc-panel__link">
              View logs
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: 12,
              marginBottom: 16,
            }}
          >
            {[
              {
                label: 'Today Views',
                value: visitorAnalytics.todayViews,
                sub: `${visitorAnalytics.todayUnique} unique today`,
              },
              {
                label: 'Last 7 Days',
                value: visitorAnalytics.last7Views,
                sub: `${visitorAnalytics.last7Unique} unique visitors`,
              },
              {
                label: 'Last 30 Days',
                value: visitorAnalytics.last30Views,
                sub: 'Total tracked views',
              },
              {
                label: 'All-Time Views',
                value: visitorAnalytics.totalViews,
                sub: `${visitorAnalytics.localeCounts.en} EN · ${visitorAnalytics.localeCounts.sw} SW`,
              },
            ].map((kpi) => (
              <div
                key={kpi.label}
                style={{
                  border: '1px solid #E5E7EB',
                  borderRadius: 12,
                  padding: '12px 14px',
                  background: '#F8FAFC',
                }}
              >
                <div style={{ fontSize: 11, fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>
                  {kpi.label}
                </div>
                <div style={{ fontSize: 22, fontWeight: 800, color: '#0B5190', marginTop: 4 }}>
                  {kpi.value.toLocaleString()}
                </div>
                <div style={{ fontSize: 11, color: '#3086BA', marginTop: 2 }}>{kpi.sub}</div>
              </div>
            ))}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 16,
            }}
          >
            {/* 7-Day Trend Bar Chart */}
            <div style={{ border: '1px solid #E5E7EB', borderRadius: 12, padding: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#0B5190', marginBottom: 10 }}>
                7-Day Daily Visits
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 110 }}>
                {(() => {
                  const maxV = Math.max(1, ...visitorAnalytics.dailyTrend.map((d) => d.views))
                  return visitorAnalytics.dailyTrend.map((d) => (
                    <div
                      key={d.label}
                      style={{
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 4,
                      }}
                    >
                      <span style={{ fontSize: 10, color: '#64748B', fontWeight: 600 }}>
                        {d.views}
                      </span>
                      <div
                        style={{
                          width: '100%',
                          height: `${Math.max(4, Math.round((d.views / maxV) * 72))}px`,
                          background: 'linear-gradient(180deg, #3086BA 0%, #0B5190 100%)',
                          borderRadius: 6,
                        }}
                      />
                      <span style={{ fontSize: 10, color: '#64748B' }}>{d.label}</span>
                    </div>
                  ))
                })()}
              </div>
            </div>

            {/* Top Pages */}
            <div style={{ border: '1px solid #E5E7EB', borderRadius: 12, padding: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#0B5190', marginBottom: 10 }}>
                Top Pages (30 Days)
              </div>
              {visitorAnalytics.topPages.length === 0 ? (
                <p className="scc-card__desc">Waiting for first live visits after deploy.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {(() => {
                    const maxP = Math.max(1, ...visitorAnalytics.topPages.map((p) => p.views))
                    return visitorAnalytics.topPages.map((p) => (
                      <div key={p.path} style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                          <span style={{ color: '#0B5190', fontWeight: 600 }}>{p.path}</span>
                          <span style={{ color: '#64748B', fontWeight: 700 }}>{p.views}</span>
                        </div>
                        <div style={{ height: 5, background: '#E2E8F0', borderRadius: 999 }}>
                          <div
                            style={{
                              width: `${Math.max(6, Math.round((p.views / maxP) * 100))}%`,
                              height: '100%',
                              background: '#ED8D37',
                              borderRadius: 999,
                            }}
                          />
                        </div>
                      </div>
                    ))
                  })()}
                </div>
              )}
            </div>

            {/* Devices & Language */}
            <div style={{ border: '1px solid #E5E7EB', borderRadius: 12, padding: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#0B5190', marginBottom: 10 }}>
                Devices &amp; Languages
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#0B5190' }}>
                    <Smartphone size={14} color="#3086BA" /> Mobile
                  </span>
                  <strong>{visitorAnalytics.deviceCounts.mobile}</strong>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#0B5190' }}>
                    <Globe size={14} color="#3086BA" /> Desktop
                  </span>
                  <strong>{visitorAnalytics.deviceCounts.desktop}</strong>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#0B5190' }}>
                    <Smartphone size={14} color="#ED8D37" /> Tablet
                  </span>
                  <strong>{visitorAnalytics.deviceCounts.tablet}</strong>
                </div>
                <div style={{ borderTop: '1px solid #E5E7EB', paddingTop: 8, display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748B' }}>English / Kiswahili</span>
                  <strong style={{ color: '#0B5190' }}>
                    {visitorAnalytics.localeCounts.en} / {visitorAnalytics.localeCounts.sw}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer matching reference */}
      <footer className="scc-dashboard__footer">
        <span>© {new Date().getFullYear()} Success of Christ Church (Success Chapel). All rights reserved.</span>
        <div className="scc-dashboard__footer-links">
          <Link href="/" target="_blank">
            Website
          </Link>
          <Link href="/sermons" target="_blank">
            Sermons
          </Link>
          <Link href="/radio" target="_blank">
            Radio
          </Link>
          <Link href="/give" target="_blank">
            Giving
          </Link>
        </div>
        <span>v1.0.0</span>
      </footer>

      {/* Mobile-First Bottom Quick-Nav Bar */}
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
