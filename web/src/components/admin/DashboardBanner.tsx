'use client'

import React from 'react'
import { Search, X } from 'lucide-react'

export interface DashboardBannerProps {
  greeting: string
  displayName?: string | null
  localeLabel: string
  userRole: string
  searchQuery: string
  onSearchChange: (value: string) => void
}

export const DashboardBanner: React.FC<DashboardBannerProps> = ({
  greeting,
  displayName,
  localeLabel,
  userRole,
  searchQuery,
  onSearchChange,
}) => {
  return (
    <div className="scc-hero-banner">
      <div className="scc-hero-banner__content">
        <span className="scc-hero-banner__pill">WELCOME TO YOUR DASHBOARD!</span>

        <h1 className="scc-hero-banner__title">
          {greeting}
          {displayName ? `, ${displayName}` : ''}
        </h1>

        <p className="scc-hero-banner__subtitle">
          Manage Success Chapel ministries, content, and community.
        </p>

        <div className="scc-hero-banner__controls">
          <div className="scc-hero-search">
            <Search size={15} className="scc-hero-search__icon" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search CMS collections..."
              aria-label="Search CMS collections and globals"
              className="scc-hero-search__input"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="scc-hero-search__clear"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <span className="scc-hero-banner__meta">
            Locale: {localeLabel} · {userRole}
          </span>
        </div>
      </div>
    </div>
  )
}
