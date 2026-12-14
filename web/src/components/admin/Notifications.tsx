import { Bell, BellOff, MessageSquareHeart, X } from 'lucide-react'
import type { ServerProps } from 'payload'

import { NotificationPanel } from './NotificationPanel'

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Africa/Dar_es_Salaam',
})

export default async function Notifications({ payload, permissions, user }: ServerProps) {
  if (!payload || !user) return null

  const canRead = permissions?.collections?.['prayer-requests']?.read
  const result = canRead
    ? await payload
        .find({
          collection: 'prayer-requests',
          where: { status: { equals: 'new' } },
          sort: '-createdAt',
          limit: 5,
          depth: 0,
          select: { createdAt: true },
          overrideAccess: false,
          user,
        })
        .catch(() => null)
    : { docs: [], totalDocs: 0 }

  const count = result?.totalDocs ?? 0
  const label = !result
    ? 'Notifications unavailable'
    : count > 0
      ? `${count} new prayer request${count === 1 ? '' : 's'}`
      : 'No new notifications'
  const requestsUrl = `${payload.config.routes.admin}/collections/prayer-requests`

  return (
    <>
      <button
        type="button"
        className="scc-notifications"
        popoverTarget="scc-notifications-panel"
        aria-label={`Notifications: ${label}`}
        title={label}
      >
        <Bell size={19} aria-hidden="true" />
        {count > 0 && (
          <span className="scc-notifications__badge">{count > 99 ? '99+' : count}</span>
        )}
      </button>
      <NotificationPanel>
        <header>
          <strong>Notifications</strong>
          <button type="button" aria-label="Close notifications">
            <X size={18} aria-hidden="true" />
          </button>
        </header>
        {result?.docs.map(({ id, createdAt }) => (
          <div className="scc-notification-row" key={id}>
            <MessageSquareHeart size={18} aria-hidden="true" />
            <div>
              <strong>Prayer request #{id}</strong>
              <time dateTime={createdAt}>{dateFormat.format(new Date(createdAt))} EAT</time>
            </div>
            <a href={`${requestsUrl}/${id}`} aria-label={`Open prayer request ${id}`}>Open</a>
          </div>
        ))}
        {count === 0 && (
          <div className="scc-notification-row">
            <BellOff size={18} aria-hidden="true" />
            {label}
          </div>
        )}
        {result && count > result.docs.length && (
          <div className="scc-notification-row">
            <Bell size={18} aria-hidden="true" />
            <div>All {count} new requests</div>
            <a href={`${requestsUrl}?where[status][equals]=new`} aria-label="Open all new requests">
              Open
            </a>
          </div>
        )}
      </NotificationPanel>
    </>
  )
}
