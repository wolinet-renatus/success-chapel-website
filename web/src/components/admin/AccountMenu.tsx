import { LogOut, UserRound } from 'lucide-react'
import type { ServerProps } from 'payload'
import { formatAdminURL } from 'payload/shared'

export default function AccountMenu({ payload, user }: ServerProps) {
  if (!payload || !user) return null

  const adminRoute = payload.config.routes.admin
  const { account, logout } = payload.config.admin.routes

  return (
    <>
      <button
        type="button"
        className="scc-account-trigger"
        popoverTarget="scc-account-panel"
        aria-label="Account menu, online"
        title="Account menu"
      >
        <UserRound size={20} aria-hidden="true" />
      </button>
      <div id="scc-account-panel" popover="auto" aria-label="Account">
        <div className="scc-account-summary">
          <strong>{user.name || user.email}</strong>
          <span>Online</span>
        </div>
        <a href={formatAdminURL({ adminRoute, path: account })}>
          <UserRound size={17} aria-hidden="true" />
          View Profile
        </a>
        <a className="scc-account-logout" href={formatAdminURL({ adminRoute, path: logout })}>
          <LogOut size={17} aria-hidden="true" />
          Log Out
        </a>
      </div>
    </>
  )
}
