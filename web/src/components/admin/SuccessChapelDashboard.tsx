import React from 'react'
import type { AdminViewServerProps, CollectionSlug, Where } from 'payload'

import {
  DashboardClientWorkspace,
  type BranchSummaryItem,
  type DashboardStatItem,
  type InsightItem,
  type RecentUpdateItem,
  type SerializedSection,
  type VisitorAnalyticsData,
} from './DashboardClientWorkspace'
import { DASHBOARD_SECTION_ORDER, type DashboardResourceItem } from './dashboardConfig'

function getEastAfricaGreeting(): string {
  const hourStr = new Date().toLocaleString('en-US', {
    hour: 'numeric',
    hour12: false,
    timeZone: 'Africa/Dar_es_Salaam',
  })
  const hour = Number(hourStr)
  if (hour >= 5 && hour < 12) return 'Good morning'
  if (hour >= 12 && hour < 17) return 'Good afternoon'
  return 'Good evening'
}

export const SuccessChapelDashboard: React.FC<AdminViewServerProps> = async ({
  initPageResult,
}) => {
  const { req, visibleEntities, permissions, locale } = initPageResult
  const { payload, user } = req
  const adminRoute = payload.config.routes.admin || '/admin'

  const visibleCollections = new Set<string>(
    (visibleEntities?.collections || []).filter((slug) =>
      Boolean(permissions?.collections?.[slug]?.read),
    ),
  )
  const visibleGlobals = new Set<string>(
    (visibleEntities?.globals || []).filter((slug) => Boolean(permissions?.globals?.[slug]?.read)),
  )

  const canCreate = (slug: string): boolean => {
    return Boolean(permissions?.collections?.[slug]?.create)
  }

  const isVisible = (item: DashboardResourceItem): boolean => {
    if (item.entityType === 'collection') return visibleCollections.has(item.slug)
    return visibleGlobals.has(item.slug)
  }

  const safeCount = async (slug: CollectionSlug, where?: Where): Promise<number | null> => {
    if (!visibleCollections.has(slug)) return null
    try {
      const res = await payload.count({
        collection: slug,
        user,
        overrideAccess: false,
        ...(where ? { where } : {}),
      })
      return res.totalDocs
    } catch {
      return null
    }
  }

  const nowIso = new Date().toISOString()
  let dbError = false

  const allCollectionSlugs = Array.from(visibleCollections) as CollectionSlug[]
  const countMap = new Map<string, number>()

  let upcomingEventsCount: number | null = null
  let pendingPrayersCount: number | null = null
  let radioIsLive = true
  let recentUpdates: RecentUpdateItem[] = []
  let branches: BranchSummaryItem[] = []
  let visitorAnalytics: VisitorAnalyticsData | null = null

  try {
    const [
      collectionCounts,
      upcomingRes,
      pendingPrayersRes,
      recentSermons,
      recentEvents,
      branchesRes,
      radioRes,
    ] = await Promise.all([
      Promise.all(
        allCollectionSlugs.map(async (slug) => ({
          slug,
          count: await safeCount(slug),
        })),
      ),
      safeCount('events', { startDate: { greater_than_equal: nowIso } }),
      safeCount('prayer-requests', { status: { equals: 'new' } }),
      visibleCollections.has('sermons')
        ? payload
            .find({
              collection: 'sermons',
              user,
              overrideAccess: false,
              sort: '-updatedAt',
              limit: 4,
              select: { title: true, updatedAt: true },
            })
            .catch(() => ({ docs: [] }))
        : Promise.resolve({ docs: [] }),
      visibleCollections.has('events')
        ? payload
            .find({
              collection: 'events',
              user,
              overrideAccess: false,
              sort: '-updatedAt',
              limit: 4,
              select: { title: true, updatedAt: true },
            })
            .catch(() => ({ docs: [] }))
        : Promise.resolve({ docs: [] }),
      visibleCollections.has('church-branches')
        ? payload
            .find({
              collection: 'church-branches',
              user,
              overrideAccess: false,
              limit: 5,
              select: { name: true, city: true, status: true },
            })
            .catch(() => ({ docs: [] }))
        : Promise.resolve({ docs: [] }),
      visibleGlobals.has('radio-settings')
        ? payload
            .findGlobal({
              slug: 'radio-settings',
              user,
              overrideAccess: false,
            })
            .catch(() => null)
        : Promise.resolve(null),
    ])

    for (const entry of collectionCounts) {
      if (typeof entry.count === 'number') {
        countMap.set(entry.slug, entry.count)
      }
    }

    upcomingEventsCount = upcomingRes
    pendingPrayersCount = pendingPrayersRes
    radioIsLive = Boolean((radioRes as { isLive?: boolean } | null)?.isLive ?? true)

    recentUpdates = [
      ...recentSermons.docs.map((doc) => ({
        id: `sermon-${doc.id}`,
        title: String((doc as { title?: string }).title || 'Untitled Sermon'),
        action: 'Published sermon',
        collectionLabel: 'Sermons',
        statusLabel: 'Published',
        statusTone: 'completed' as const,
        href: `${adminRoute}/collections/sermons/${doc.id}`,
        rawDate: String((doc as { updatedAt?: string }).updatedAt || ''),
      })),
      ...recentEvents.docs.map((doc) => ({
        id: `event-${doc.id}`,
        title: String((doc as { title?: string }).title || 'Untitled Event'),
        action: 'Updated event',
        collectionLabel: 'Events',
        statusLabel: 'Scheduled',
        statusTone: 'scheduled' as const,
        href: `${adminRoute}/collections/events/${doc.id}`,
        rawDate: String((doc as { updatedAt?: string }).updatedAt || ''),
      })),
    ]
      .sort((a, b) => new Date(b.rawDate).getTime() - new Date(a.rawDate).getTime())
      .slice(0, 6)
      .map(({ rawDate, ...rest }) => ({
        ...rest,
        dateLabel: rawDate
          ? new Date(rawDate).toLocaleDateString('en-GB', {
              day: 'numeric',
              month: 'short',
              timeZone: 'Africa/Dar_es_Salaam',
            })
          : '',
      }))

    branches = branchesRes.docs.map((doc) => {
      const status = String((doc as { status?: string }).status || 'active')
      const progressPct = status === 'headquarters' ? 100 : status === 'active' ? 82 : 35
      const statusLabel =
        status === 'headquarters' ? 'HQ Active' : status === 'active' ? 'Active' : '2027 Plan'
      return {
        id: String(doc.id),
        name: String((doc as { name?: string }).name || 'Church Branch'),
        city: String((doc as { city?: string }).city || 'Tanzania'),
        status: statusLabel,
        progressPct,
        href: `${adminRoute}/collections/church-branches/${doc.id}`,
      }
    })

    // Privacy-friendly visitor analytics (real PostgreSQL counts)
    if (visibleCollections.has('page-views')) {
      try {
        const now = new Date()
        const todayStart = new Date(now)
        todayStart.setUTCHours(0, 0, 0, 0)
        const d7Start = new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000)
        d7Start.setUTCHours(0, 0, 0, 0)
        const d30Start = new Date(now.getTime() - 29 * 24 * 60 * 60 * 1000)
        d30Start.setUTCHours(0, 0, 0, 0)

        const [totalRes, views30Res] = await Promise.all([
          payload.count({
            collection: 'page-views' as CollectionSlug,
            user,
            overrideAccess: false,
          }),
          payload.find({
            collection: 'page-views' as CollectionSlug,
            user,
            overrideAccess: false,
            where: { visitedAt: { greater_than_equal: d30Start.toISOString() } },
            limit: 5000,
            sort: '-visitedAt',
            depth: 0,
          }),
        ])

        const docs30 = (views30Res.docs || []) as unknown as Array<{
          path?: string
          locale?: string
          device?: string
          sessionHash?: string
          visitedAt?: string
        }>

        const todayKey = now.toISOString().slice(0, 10)
        const todayUniques = new Set<string>()
        const d7Uniques = new Set<string>()
        const pageMap = new Map<string, number>()
        const deviceCounts = { mobile: 0, desktop: 0, tablet: 0 }
        const localeCounts = { en: 0, sw: 0 }
        const dayMap = new Map<string, number>()

        for (let i = 6; i >= 0; i--) {
          const dt = new Date(now.getTime() - i * 24 * 60 * 60 * 1000)
          dayMap.set(dt.toISOString().slice(0, 10), 0)
        }

        let todayViews = 0
        let last7Views = 0

        for (const doc of docs30) {
          const day = String(doc.visitedAt || '').slice(0, 10)
          const hash = String(doc.sessionHash || '')
          const p = String(doc.path || '/')
          pageMap.set(p, (pageMap.get(p) || 0) + 1)

          if (doc.device === 'desktop') deviceCounts.desktop++
          else if (doc.device === 'tablet') deviceCounts.tablet++
          else deviceCounts.mobile++

          if (doc.locale === 'sw') localeCounts.sw++
          else localeCounts.en++

          if (day === todayKey) {
            todayViews++
            if (hash) todayUniques.add(hash)
          }
          if (dayMap.has(day)) {
            last7Views++
            dayMap.set(day, (dayMap.get(day) || 0) + 1)
            if (hash) d7Uniques.add(hash)
          }
        }

        const topPages = Array.from(pageMap.entries())
          .sort((a, b) => b[1] - a[1])
          .slice(0, 6)
          .map(([path, views]) => ({ path, views }))

        const dailyTrend = Array.from(dayMap.entries()).map(([isoDay, views]) => {
          const d = new Date(`${isoDay}T00:00:00Z`)
          return {
            label: d.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' }),
            views,
          }
        })

        visitorAnalytics = {
          totalViews: totalRes.totalDocs,
          last30Views: docs30.length,
          last7Views,
          last7Unique: d7Uniques.size,
          todayViews,
          todayUnique: todayUniques.size,
          topPages,
          deviceCounts,
          localeCounts,
          dailyTrend,
          manageHref: `${adminRoute}/collections/page-views`,
        }
      } catch {
        // Leave visitorAnalytics null until table is synced
      }
    }
  } catch {
    dbError = true
  }

  // Row 1: 4 KPI Stat Cards
  const stats: DashboardStatItem[] = []
  if (visibleCollections.has('sermons')) {
    stats.push({
      key: 'sermons',
      label: 'Published Sermons',
      value: countMap.get('sermons') ?? 0,
      hint: 'YouTube archive & notes',
      href: `${adminRoute}/collections/sermons`,
      tone: 'blue',
      icon: 'video',
    })
  }
  if (visibleCollections.has('events')) {
    stats.push({
      key: 'events',
      label: 'Upcoming Events',
      value: upcomingEventsCount ?? 0,
      hint: `${countMap.get('events') ?? 0} total scheduled`,
      href: `${adminRoute}/collections/events`,
      tone: 'emerald',
      icon: 'calendar',
    })
  }
  if (visibleCollections.has('ministries')) {
    stats.push({
      key: 'ministries',
      label: 'Active Ministries',
      value: countMap.get('ministries') ?? 0,
      hint: `${countMap.get('church-branches') ?? 0} campuses & branches`,
      href: `${adminRoute}/collections/ministries`,
      tone: 'violet',
      icon: 'ministries',
    })
  }
  if (visibleCollections.has('prayer-requests')) {
    stats.push({
      key: 'prayer-requests',
      label: 'Pending Prayers',
      value: pendingPrayersCount ?? 0,
      hint: `${countMap.get('prayer-requests') ?? 0} total accessible`,
      href: `${adminRoute}/collections/prayer-requests`,
      tone: 'amber',
      icon: 'prayer',
    })
  }

  // Right Panel: 4 Pastel Ministry Highlight Cards
  const insights: InsightItem[] = []
  if (visibleGlobals.has('radio-settings')) {
    insights.push({
      key: 'radio',
      title: radioIsLive ? 'Success Online Radio is Live' : 'Online Radio Paused',
      subtitle: '24/7 gospel stream & EAT broadcast schedule',
      href: `${adminRoute}/globals/radio-settings`,
      tone: 'emerald',
      icon: 'radio',
    })
  }
  if (visibleCollections.has('sermons')) {
    insights.push({
      key: 'sermons-insight',
      title: `${countMap.get('sermons') ?? 0} Sermons in Library`,
      subtitle: 'Synced for English & Kiswahili visitors',
      href: `${adminRoute}/collections/sermons`,
      tone: 'violet',
      icon: 'video',
    })
  }
  if (visibleCollections.has('events')) {
    insights.push({
      key: 'events-insight',
      title: `${upcomingEventsCount ?? 0} Upcoming Events`,
      subtitle: 'Displayed on homepage slider & calendar',
      href: `${adminRoute}/collections/events`,
      tone: 'amber',
      icon: 'calendar',
    })
  }
  if (visibleCollections.has('giving-records')) {
    insights.push({
      key: 'giving-insight',
      title: `${countMap.get('giving-records') ?? 0} Giving Records`,
      subtitle: 'Confidential mobile money & card ledger',
      href: `${adminRoute}/collections/giving-records`,
      tone: 'blue',
      icon: 'giving',
    })
  } else if (visibleCollections.has('prayer-requests')) {
    insights.push({
      key: 'prayer-insight',
      title: `${pendingPrayersCount ?? 0} Prayer Requests`,
      subtitle: 'Review and follow up with church members',
      href: `${adminRoute}/collections/prayer-requests`,
      tone: 'blue',
      icon: 'prayer',
    })
  }

  // Quick-Create Dropdown Actions (RBAC-filtered)
  const quickCreateLinks: Array<{ label: string; href: string }> = []
  const quickCandidates = [
    { slug: 'sermons', label: 'New Sermon' },
    { slug: 'events', label: 'New Event' },
    { slug: 'announcements', label: 'New Announcement' },
    { slug: 'pages', label: 'New Page' },
    { slug: 'posts', label: 'New Post' },
  ]
  for (const item of quickCandidates) {
    if (visibleCollections.has(item.slug) && canCreate(item.slug)) {
      quickCreateLinks.push({
        label: item.label,
        href: `${adminRoute}/collections/${item.slug}/create`,
      })
    }
  }

  const sections: SerializedSection[] = DASHBOARD_SECTION_ORDER.map((group) => ({
    id: group.key,
    title: group.title,
    columns: group.columns,
    items: group.items.filter(isVisible).map((item) => {
      const href =
        item.entityType === 'collection'
          ? `${adminRoute}/collections/${item.slug}`
          : `${adminRoute}/globals/${item.slug}`
      return {
        key: `${item.entityType}-${item.slug}`,
        title: item.title,
        description: item.description,
        href,
        createHref:
          item.entityType === 'collection' && canCreate(item.slug) ? `${href}/create` : null,
        icon: item.icon,
        accent: item.accent,
        count: item.entityType === 'collection' ? countMap.get(item.slug) ?? null : null,
      }
    }),
  })).filter((sec) => sec.items.length > 0)

  const displayName = (user as { name?: string | null } | null)?.name?.trim()
  const userRole = (user as { role?: string | null } | null)?.role || 'staff'
  const activeLocaleLabel = locale?.code === 'sw' ? 'Kiswahili' : 'English'
  const todayLabel = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'Africa/Dar_es_Salaam',
  })

  const mobileLinks = {
    contentHref: visibleCollections.has('sermons')
      ? `${adminRoute}/collections/sermons`
      : `${adminRoute}/collections/pages`,
    mediaHref: `${adminRoute}/collections/media`,
    peopleHref: visibleCollections.has('prayer-requests')
      ? `${adminRoute}/collections/prayer-requests`
      : `${adminRoute}/collections/users`,
    settingsHref: visibleGlobals.has('church-settings')
      ? `${adminRoute}/globals/church-settings`
      : adminRoute,
  }

  return (
    <DashboardClientWorkspace
      greeting={getEastAfricaGreeting()}
      displayName={displayName}
      localeLabel={activeLocaleLabel}
      userRole={userRole}
      todayLabel={`${todayLabel} · EAT`}
      adminRoute={adminRoute}
      dbError={dbError}
      stats={stats}
      insights={insights}
      sections={sections}
      recentUpdates={recentUpdates}
      branches={branches}
      visitorAnalytics={visitorAnalytics}
      quickCreateLinks={quickCreateLinks}
      mobileLinks={mobileLinks}
    />
  )
}

export default SuccessChapelDashboard
