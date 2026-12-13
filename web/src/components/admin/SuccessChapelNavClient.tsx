'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useNav } from '@payloadcms/ui'
import React from 'react'
import {
  ArrowLeftRight,
  Building2,
  Calendar,
  ClipboardList,
  ExternalLink,
  FileText,
  Folder,
  HeartHandshake,
  Image,
  Inbox,
  LayoutDashboard,
  LogOut,
  Megaphone,
  MessageSquareHeart,
  Newspaper,
  PanelBottom,
  PanelLeftClose,
  PanelTop,
  Radio,
  Search,
  Settings,
  Users,
  UsersRound,
  Video,
  Wallet,
} from 'lucide-react'

import type { DashboardIconName } from './dashboardConfig'

const NAV_ICON_MAP: Record<DashboardIconName, React.ComponentType<{ size?: number }>> = {
  'file-text': FileText,
  newspaper: Newspaper,
  image: Image,
  folder: Folder,
  users: Users,
  'arrow-left-right': ArrowLeftRight,
  'clipboard-list': ClipboardList,
  inbox: Inbox,
  search: Search,
  building: Building2,
  calendar: Calendar,
  megaphone: Megaphone,
  'panel-top': PanelTop,
  'panel-bottom': PanelBottom,
  'heart-handshake': HeartHandshake,
  'message-square-heart': MessageSquareHeart,
  wallet: Wallet,
  video: Video,
  'users-round': UsersRound,
  settings: Settings,
  radio: Radio,
}

export interface SerializedNavGroup {
  id: string
  label: string
  items: Array<{
    key: string
    title: string
    href: string
    icon: DashboardIconName
  }>
}

export interface SuccessChapelNavClientProps {
  adminRoute: string
  groups: SerializedNavGroup[]
  userName: string
  userRole: string
  userInitials: string
}

export const SuccessChapelNavClient: React.FC<SuccessChapelNavClientProps> = ({
  adminRoute,
  groups,
  userName,
  userRole,
  userInitials,
}) => {
  const pathname = usePathname()
  const { hydrated, navOpen, navRef, setNavOpen, shouldAnimate } = useNav()

  const asideClasses = [
    'nav',
    'scc-nav',
    navOpen && 'nav--nav-open',
    shouldAnimate && 'nav--nav-animate',
    hydrated && 'nav--nav-hydrated',
  ]
    .filter(Boolean)
    .join(' ')

  const isDashboardActive = pathname === adminRoute || pathname === `${adminRoute}/`

  return (
    <aside className={asideClasses} inert={!navOpen ? true : undefined}>
      <div className="nav__scroll scc-nav__inner" ref={navRef}>
        {/* Top Docked Brand Header */}
        <div className="scc-nav__brand">
          <Link href={adminRoute} className="scc-nav__brand-link">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/church/scc-logo.png"
              alt="Success Chapel Logo"
              className="scc-nav__logo"
            />
            <span className="scc-nav__brand-text">Success Chapel</span>
          </Link>
          <button
            type="button"
            onClick={() => setNavOpen(false)}
            className="scc-nav__collapse-btn"
            aria-label="Collapse sidebar"
            title="Collapse sidebar"
          >
            <PanelLeftClose size={16} aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Navigation Groups */}
        <nav className="scc-nav__groups" aria-label="CMS navigation">
          {/* MAIN Group */}
          <div className="scc-nav__group">
            <div className="scc-nav__group-label">MAIN</div>
            <Link
              href={adminRoute}
              className={`scc-nav__item${isDashboardActive ? ' scc-nav__item--active' : ''}`}
            >
              <LayoutDashboard size={16} className="scc-nav__item-icon" aria-hidden="true" />
              <span>Dashboard</span>
            </Link>
          </div>

          {groups.map((group) => (
            <div key={group.id} className="scc-nav__group">
              <div className="scc-nav__group-label">{group.label}</div>
              {group.items.map((item) => {
                const IconComp = NAV_ICON_MAP[item.icon] ?? FileText
                const isActive =
                  pathname === item.href || pathname.startsWith(`${item.href}/`)
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    className={`scc-nav__item${isActive ? ' scc-nav__item--active' : ''}`}
                  >
                    <IconComp size={16} />
                    <span className="scc-nav__item-label">{item.title}</span>
                  </Link>
                )
              })}
            </div>
          ))}
        </nav>

        {/* Pinned Bottom User Profile & Logout (Matching Reference Bottom-Left) */}
        <div className="scc-nav__footer">
          <Link href={`${adminRoute}/account`} className="scc-nav__profile">
            <span className="scc-nav__avatar">{userInitials}</span>
            <span className="scc-nav__profile-info">
              <span className="scc-nav__profile-name">{userName}</span>
              <span className="scc-nav__profile-role">{userRole}</span>
            </span>
          </Link>

          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="scc-nav__site-btn"
          >
            <ExternalLink size={14} aria-hidden="true" />
            <span>View Live Site</span>
          </Link>

          <Link href={`${adminRoute}/logout`} className="scc-nav__logout">
            <LogOut size={14} aria-hidden="true" />
            <span>Logout</span>
          </Link>
        </div>
      </div>
    </aside>
  )
}
