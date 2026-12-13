import clsx from 'clsx'
import React from 'react'

interface Props {
  className?: string
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
}

export const Logo = (props: Props) => {
  const { loading: loadingFromProps, priority: priorityFromProps, className } = props

  const loading = loadingFromProps || 'lazy'
  const priority = priorityFromProps || 'low'

  return (
    /* eslint-disable @next/next/no-img-element */
    <img
      alt="Success of Christ Church (Success Chapel) Logo"
      width={120}
      height={100}
      loading={loading}
      fetchPriority={priority}
      decoding="async"
      className={clsx('max-w-[7rem] w-full h-auto object-contain', className)}
      src="/images/church/scc-logo.png"
    />
  )
}
