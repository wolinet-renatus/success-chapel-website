'use client'

import React, { useEffect, useState } from 'react'
import { Loader2, PenLine, ShieldCheck, UserCog } from 'lucide-react'

interface QuickAccount {
  id: 'admin' | 'editor' | 'author'
  roleLabel: string
  scope: string
  email: string
  password: string
  accent: string
}

const DEMO_ACCOUNTS: QuickAccount[] = [
  {
    id: 'admin',
    roleLabel: 'Admin',
    scope: 'Full CMS, Giving & Settings',
    email: 'admin@successchapel.or.tz',
    password: 'SuccessChapel@2026',
    accent: '#0B5190',
  },
  {
    id: 'editor',
    roleLabel: 'Editor',
    scope: 'Sermons, Events & Media',
    email: 'media@successchapel.or.tz',
    password: 'EditorChapel@2026',
    accent: '#3086BA',
  },
  {
    id: 'author',
    roleLabel: 'Author',
    scope: 'Drafts & Announcements',
    email: 'author@successchapel.or.tz',
    password: 'AuthorChapel@2026',
    accent: '#ED8D37',
  },
]

const PRODUCTION_HOSTS = new Set(['successchapel.or.tz', 'www.successchapel.or.tz'])

export const AfterLogin: React.FC = () => {
  const [visible, setVisible] = useState(false)
  const [loadingRole, setLoadingRole] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const host = window.location.hostname.toLowerCase()
    if (!PRODUCTION_HOSTS.has(host)) {
      setVisible(true)
    }
  }, [])

  if (!visible) return null

  const handleQuickLogin = async (account: QuickAccount) => {
    setError(null)
    setLoadingRole(account.id)
    try {
      const res = await fetch('/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          email: account.email,
          password: account.password,
        }),
      })

      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as {
          message?: string
          errors?: Array<{ message?: string }>
        }
        throw new Error(
          data?.errors?.[0]?.message || data?.message || 'Unable to sign in with this demo account.',
        )
      }

      window.location.href = '/admin'
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Quick sign-in failed.')
      setLoadingRole(null)
    }
  }

  const renderIcon = (id: QuickAccount['id']) => {
    if (loadingRole === id) return <Loader2 className="scc-quick-login__spin" size={16} />
    if (id === 'admin') return <ShieldCheck size={16} />
    if (id === 'editor') return <UserCog size={16} />
    return <PenLine size={16} />
  }

  return (
    <div className="scc-quick-login" aria-label="One-click test login">
      <div className="scc-quick-login__divider">
        <span>One-Click Test Sign-In</span>
      </div>

      <div className="scc-quick-login__grid">
        {DEMO_ACCOUNTS.map((account) => {
          const isBusy = loadingRole !== null
          const isCurrent = loadingRole === account.id
          return (
            <button
              key={account.id}
              type="button"
              disabled={isBusy}
              onClick={() => handleQuickLogin(account)}
              className={`scc-quick-login__btn scc-quick-login__btn--${account.id}`}
              style={{ ['--role-accent' as string]: account.accent }}
              title={`Sign in as ${account.roleLabel} (${account.email})`}
            >
              <span className="scc-quick-login__icon">{renderIcon(account.id)}</span>
              <span className="scc-quick-login__meta">
                <strong className="scc-quick-login__role">
                  {isCurrent ? 'Signing in...' : account.roleLabel}
                </strong>
                <span className="scc-quick-login__scope">{account.scope}</span>
              </span>
            </button>
          )
        })}
      </div>

      {error && (
        <p className="scc-quick-login__error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default AfterLogin
