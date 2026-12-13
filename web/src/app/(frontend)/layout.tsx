import type { Metadata } from 'next'

import { cn } from '@/utilities/ui'
import { GeistMono } from 'geist/font/mono'
import { GeistSans } from 'geist/font/sans'
import React, { Suspense } from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

import { AdminBar } from '@/components/AdminBar'
import { ChurchFooter } from '@/components/church/ChurchFooter'
import { ChurchHeader } from '@/components/church/ChurchHeader'
import { RadioProvider, type RadioConfig } from '@/components/church/RadioProvider'
import { Providers } from '@/providers'
import { InitTheme } from '@/providers/Theme/InitTheme'
import { draftMode } from 'next/headers'

import './globals.css'
import { getServerSideURL } from '@/utilities/getURL'

async function getRadioConfig(): Promise<RadioConfig> {
  const fallback: RadioConfig = {
    stationName: 'Success Online Radio',
    tagline: '24/7 Gospel Radio of Success of Christ Ministries',
    streamUrl: null,
    onlineRadioBoxUrl: 'https://onlineradiobox.com/tz/success/',
    isLive: true,
  }

  try {
    const payload = await getPayload({ config: configPromise })
    const radio = await payload.findGlobal({ slug: 'radio-settings' })
    return {
      stationName: radio.stationName || fallback.stationName,
      tagline: radio.tagline || fallback.tagline,
      streamUrl: radio.streamUrl || null,
      onlineRadioBoxUrl: radio.onlineRadioBoxUrl || fallback.onlineRadioBoxUrl,
      isLive: radio.isLive ?? true,
    }
  } catch {
    return fallback
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()
  const radioConfig = await getRadioConfig()

  return (
    <html
      className={cn(GeistSans.variable, GeistMono.variable, 'scroll-smooth')}
      data-theme="light"
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <link href="/favicon.ico" rel="icon" sizes="any" />
        <link href="/favicon-32x32.png" rel="icon" sizes="32x32" type="image/png" />
        <link href="/favicon-16x16.png" rel="icon" sizes="16x16" type="image/png" />
        <link href="/apple-touch-icon.png" rel="apple-touch-icon" sizes="180x180" />
        <link href="/site.webmanifest" rel="manifest" />
        <meta name="theme-color" content="#0B5190" />
      </head>
      <body className="bg-white text-slate-900 antialiased">
        <Providers>
          <InitTheme />
          <RadioProvider config={radioConfig}>
            <AdminBar
              adminBarProps={{
                preview: isEnabled,
              }}
            />

            <Suspense fallback={<div className="h-16 bg-[#0B1F3A]" />}>
              <ChurchHeader />
            </Suspense>

            <main>{children}</main>

            <ChurchFooter />
          </RadioProvider>
        </Providers>
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  title: {
    default: 'Success Chapel — Success of Christ Church | Dodoma, Tanzania',
    template: '%s | Success Chapel',
  },
  description:
    'Success of Christ Church (Success Chapel) headquartered at Nzinje Zuzu, Dodoma, Tanzania. Watch sermons from Rev. Dr. Sako Mayrick, listen to Success Online Radio 24/7, plan your visit, and give online.',
}
