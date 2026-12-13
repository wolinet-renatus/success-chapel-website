import React from 'react'
import type { AdminViewServerProps, CollectionSlug, Where } from 'payload'

import {
  DashboardClientWorkspace,
  type DashboardStatItem,
  type RecentUpdateItem,
  type SerializedSection,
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
  let recentUpdates: RecentUpdateItem[] = []

  try {
    const [collectionCounts, upcomingRes, pendingPrayersRes, recentSermons, recentEvents] =
      await Promise.all([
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
                limit: 3,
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
                limit: 3,
                select: { title: true, updatedAt: true },
              })
              .catch(() => ({ docs: [] }))
          : Promise.resolve({ docs: [] }),
      ])

    for (const entry of collectionCounts) {
      if (typeof entry.count === 'number') {
        countMap.set(entry.slug, entry.count)
      }
    }

    upcomingEventsCount = upcomingRes
    pendingPrayersCount = pendingPrayersRes

    recentUpdates = [
      ...recentSermons.docs.map((doc) => ({
        id: `sermon-${doc.id}`,
        title: String((doc as { title?: string }).title || 'Untitled Sermon'),
        type: 'Sermon' as const,
        href: `${adminRoute}/collections/sermons/${doc.id}`,
        rawDate: String((doc as { updatedAt?: string }).updatedAt || ''),
      })),
      ...recentEvents.docs.map((doc) => ({
        id: `event-${doc.id}`,
        title: String((doc as { title?: string }).title || 'Untitled Event'),
        type: 'Event' as const,
        href: `${adminRoute}/collections/events/${doc.id}`,
        rawDate: String((doc as { updatedAt?: string }).updatedAt || ''),
      })),
    ]
      .sort((a, b) => new Date(b.rawDate).getTime() - new Date(a.rawDate).getTime())
      .slice(0, 5)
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
  } catch {
    dbError = true
  }

  const stats: DashboardStatItem[] = []
  if (visibleCollections.has('sermons')) {
    stats.push({
      key: 'sermons',
      label: 'Published Sermons',
      value: countMap.get('sermons') ?? 0,
      hint: 'YouTube archive & notes',
      href: `${adminRoute}/collections/sermons`,
      tone: 'globe',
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
      tone: 'flame',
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
      tone: 'blue',
      icon: 'ministries',
    })
  }
  if (visibleCollections.has('prayer-requests')) {
    stats.push({
      key: 'prayer-requests',
      label: 'Pending Prayer Requests',
      value: pendingPrayersCount ?? 0,
      hint: `${countMap.get('prayer-requests') ?? 0} total accessible`,
      href: `${adminRoute}/collections/prayer-requests`,
      tone: 'red',
      icon: 'prayer',
    })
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
      adminRoute={adminRoute}
      dbError={dbError}
      stats={stats}
      sections={sections}
      recentUpdates={recentUpdates}
      mobileLinks={mobileLinks}
    />
  )
}

export default SuccessChapelDashboard
