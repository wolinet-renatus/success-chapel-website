import Link from 'next/link'
import React from 'react'
import {
  ArrowLeftRight,
  Building2,
  Calendar,
  ChevronRight,
  ClipboardList,
  FileText,
  Folder,
  GraduationCap,
  HeartHandshake,
  Image,
  Inbox,
  Megaphone,
  MessageSquareHeart,
  Newspaper,
  PanelBottom,
  PanelTop,
  Plus,
  Radio,
  Search,
  Settings,
  Users,
  UsersRound,
  Video,
  Wallet,
} from 'lucide-react'

import type { DashboardAccent, DashboardIconName } from './dashboardConfig'

const ICON_MAP: Record<DashboardIconName, React.ComponentType<{ size?: number }>> = {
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
  'graduation-cap': GraduationCap,
}

export interface DashboardCardProps {
  title: string
  description: string
  href: string
  createHref?: string | null
  icon: DashboardIconName
  accent?: DashboardAccent
  count?: number | null
}

export const DashboardCard: React.FC<DashboardCardProps> = ({
  title,
  description,
  href,
  createHref,
  icon,
  accent = 'blue',
  count,
}) => {
  const IconComponent = ICON_MAP[icon] ?? FileText
  const accentClass = ` scc-card--${accent}`

  return (
    <div className={`scc-card${accentClass}`}>
      <Link href={href} className="scc-card__main" aria-label={`Open ${title}`}>
        <span className="scc-card__icon-box" aria-hidden="true">
          <IconComponent size={17} />
        </span>

        <span className="scc-card__text">
          <span className="scc-card__title-row">
            <span className="scc-card__title">{title}</span>
            {typeof count === 'number' && (
              <span className="scc-card__count" aria-label={`${count} items`}>
                {count.toLocaleString()}
              </span>
            )}
          </span>
          <span className="scc-card__desc">{description}</span>
        </span>
      </Link>

      {createHref ? (
        <Link
          href={createHref}
          className="scc-card__action"
          aria-label={`Create new ${title}`}
          title={`Create new ${title}`}
        >
          <Plus size={14} aria-hidden="true" />
        </Link>
      ) : (
        <Link
          href={href}
          className="scc-card__action scc-card__action--chevron"
          aria-label={`Open ${title}`}
        >
          <ChevronRight size={15} aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}
