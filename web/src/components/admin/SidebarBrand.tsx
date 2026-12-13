'use client'

import Link from 'next/link'
import React from 'react'
import { LayoutDashboard } from 'lucide-react'

export const SidebarBrand: React.FC = () => {
  return (
    <div className="scc-sidebar-brand">
      <Link href="/admin" className="scc-sidebar-brand__head">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/church/scc-logo.png"
          alt="Success Chapel Logo"
          className="scc-sidebar-brand__logo"
        />
        <div>
          <div className="scc-sidebar-brand__title">SUCCESS CHAPEL</div>
          <div className="scc-sidebar-brand__subtitle">Content Management</div>
        </div>
      </Link>

      <div className="scc-sidebar-workspace-label">Workspace</div>
      <Link href="/admin" className="scc-sidebar-dashboard-link">
        <LayoutDashboard size={16} aria-hidden="true" />
        <span>Dashboard</span>
      </Link>
    </div>
  )
}

export default SidebarBrand
