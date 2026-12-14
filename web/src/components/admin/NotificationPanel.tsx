'use client'

import type { ReactNode } from 'react'

export function NotificationPanel({ children }: { children: ReactNode }) {
  return (
    <div
      id="scc-notifications-panel"
      popover="auto"
      aria-label="Notifications"
      onClick={(event) => event.currentTarget.hidePopover()}
    >
      {children}
    </div>
  )
}
