import React from 'react'
import type { ServerProps } from 'payload'

import { DASHBOARD_SECTION_ORDER, type DashboardResourceItem } from './dashboardConfig'
import { SuccessChapelNavClient, type SerializedNavGroup } from './SuccessChapelNavClient'

type NavServerProps = ServerProps & {
  visibleEntities?: {
    collections?: string[]
    globals?: string[]
  }
}

export const SuccessChapelNav: React.FC<NavServerProps> = ({
  payload,
  permissions,
  user,
  visibleEntities,
}) => {
  if (!payload?.config) return null

  const adminRoute = payload.config.routes.admin || '/admin'

  const visibleCollections = new Set<string>(
    (visibleEntities?.collections || []).filter((slug) =>
      Boolean(permissions?.collections?.[slug]?.read),
    ),
  )
  const visibleGlobals = new Set<string>(
    (visibleEntities?.globals || []).filter((slug) => Boolean(permissions?.globals?.[slug]?.read)),
  )

  const isVisible = (item: DashboardResourceItem): boolean => {
    if (item.entityType === 'collection') return visibleCollections.has(item.slug)
    return visibleGlobals.has(item.slug)
  }

  const groups: SerializedNavGroup[] = DASHBOARD_SECTION_ORDER.map((section) => ({
    id: section.key,
    label: section.title.toUpperCase(),
    items: section.items.filter(isVisible).map((item) => ({
      key: `${item.entityType}-${item.slug}`,
      title: item.title,
      href:
        item.entityType === 'collection'
          ? `${adminRoute}/collections/${item.slug}`
          : `${adminRoute}/globals/${item.slug}`,
      icon: item.icon,
    })),
  })).filter((g) => g.items.length > 0)

  const userName =
    (user as { name?: string | null; email?: string | null } | null)?.name?.trim() ||
    (user as { email?: string | null } | null)?.email ||
    'Staff User'
  const userRole = (user as { role?: string | null } | null)?.role || 'staff'
  const userInitials = userName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('')

  return (
    <SuccessChapelNavClient
      adminRoute={adminRoute}
      groups={groups}
      userName={userName}
      userRole={userRole}
      userInitials={userInitials}
    />
  )
}

export default SuccessChapelNav
