import type { Metadata } from 'next'

import { cn } from '@/utilities/ui'
import { GeistMono } from 'geist/font/mono'
import { GeistSans } from 'geist/font/sans'
import React, { Suspense } from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

import { AdminBar } from '@/components/AdminBar'
import {
  ChurchFooter,
  type FooterBranchItem,
  type FooterChurchData,
} from '@/components/church/ChurchFooter'
import { SiteTools } from '@/components/church/SiteTools'
import { VisitorTracker } from '@/components/church/VisitorTracker'
import { ChurchHeader, type CmsNavItem } from '@/components/church/ChurchHeader'
import { RadioProvider, type RadioConfig } from '@/components/church/RadioProvider'
import { Providers } from '@/providers'
import { InitTheme } from '@/providers/Theme/InitTheme'
import { draftMode } from 'next/headers'

import './globals.css'
import { getServerSideURL } from '@/utilities/getURL'

type RawNavItem = {
  link?: {
    type?: 'reference' | 'custom' | null
    url?: string | null
    label?: string | null
    newTab?: boolean | null
    reference?: {
      relationTo?: string
      value?: { slug?: string | null } | string | number | null
    } | null
  } | null
}

function normalizeNavItems(items?: RawNavItem[] | null): CmsNavItem[] {
  if (!Array.isArray(items)) return []
  const out: CmsNavItem[] = []
  for (const item of items) {
    const link = item?.link
    if (!link?.label) continue
    let url = link.url || ''
    if (
      link.type === 'reference' &&
      link.reference?.value &&
      typeof link.reference.value === 'object'
    ) {
      const slug = link.reference.value.slug
      if (slug) {
        url = link.reference.relationTo === 'posts' ? `/posts/${slug}` : `/${slug}`
      }
    }
    if (!url) continue
    out.push({
      label: link.label,
      url,
      newTab: Boolean(link.newTab),
    })
  }
  return out
}

async function getLayoutCmsData() {
  const defaultRadio: RadioConfig = {
    stationName: 'Success Online Radio',
    tagline: '24/7 Gospel Radio of Success of Christ Ministries',
    streamUrl: null,
    onlineRadioBoxUrl: 'https://onlineradiobox.com/tz/success/',
    isLive: true,
  }

  const emptyChurch = (radio: RadioConfig): FooterChurchData => ({
    churchName: 'Success of Christ Church (Success Chapel)',
    ministryArmName: 'Success of Christ Ministries',
    tagline: '',
    registrationInfo: '',
    postalAddress: '',
    visionText: '',
    youtubeChannelUrl: '',
    onlineRadioBoxUrl: radio.onlineRadioBoxUrl,
    radioStationName: radio.stationName,
  })

  try {
    const payload = await getPayload({ config: configPromise })
    const [
      radio,
      headerEn,
      headerSw,
      footerEn,
      footerSw,
      settingsEn,
      settingsSw,
      branchesEnRes,
      branchesSwRes,
    ] = await Promise.all([
      payload.findGlobal({ slug: 'radio-settings' }),
      payload.findGlobal({ slug: 'header', locale: 'en', depth: 1 }),
      payload.findGlobal({ slug: 'header', locale: 'sw', depth: 1 }),
      payload.findGlobal({ slug: 'footer', locale: 'en', depth: 1 }),
      payload.findGlobal({ slug: 'footer', locale: 'sw', depth: 1 }),
      payload.findGlobal({ slug: 'church-settings', locale: 'en', depth: 1 }),
      payload.findGlobal({ slug: 'church-settings', locale: 'sw', depth: 1 }),
      payload.find({ collection: 'church-branches', locale: 'en', limit: 10 }),
      payload.find({ collection: 'church-branches', locale: 'sw', limit: 10 }),
    ])

    const radioConfig: RadioConfig = {
      stationName: radio.stationName || defaultRadio.stationName,
      tagline: radio.tagline || defaultRadio.tagline,
      streamUrl: radio.streamUrl || null,
      onlineRadioBoxUrl: radio.onlineRadioBoxUrl || defaultRadio.onlineRadioBoxUrl,
      isLive: radio.isLive ?? true,
    }

    const mapSettings = (s: typeof settingsEn): FooterChurchData => ({
      churchName: s.churchName || 'Success of Christ Church (Success Chapel)',
      ministryArmName: s.ministryArmName || 'Success of Christ Ministries',
      tagline: s.tagline || '',
      registrationInfo: s.registrationInfo || '',
      postalAddress: s.postalAddress || '',
      visionText: s.visionText || '',
      youtubeChannelUrl: s.livestream?.youtubeChannelUrl || '',
      onlineRadioBoxUrl: radioConfig.onlineRadioBoxUrl,
      radioStationName: radioConfig.stationName,
      facebookUrl: s.socialLinks?.facebook || undefined,
      instagramUrl: s.socialLinks?.instagram || undefined,
      contactEmail: s.primaryContact?.email || undefined,
      contactPhone: s.primaryContact?.phone || undefined,
      whatsapp: s.primaryContact?.whatsappNumber || undefined,
    })

    const mapBranches = (docs: typeof branchesEnRes.docs): FooterBranchItem[] =>
      docs.map((b) => ({
        id: b.id,
        slug: b.slug,
        name: b.name,
        address: b.address || b.city,
        city: b.city,
        status: b.status || 'active',
        campusPastor: b.campusPastor || undefined,
        phone: b.phone || undefined,
      }))

    return {
      radioConfig,
      headerNavEn: normalizeNavItems(headerEn.navItems as RawNavItem[]),
      headerNavSw: normalizeNavItems(headerSw.navItems as RawNavItem[]),
      footerNavEn: normalizeNavItems(footerEn.navItems as RawNavItem[]),
      footerNavSw: normalizeNavItems(footerSw.navItems as RawNavItem[]),
      churchEn: mapSettings(settingsEn),
      churchSw: mapSettings(settingsSw),
      branchesEn: mapBranches(branchesEnRes.docs),
      branchesSw: mapBranches(branchesSwRes.docs),
    }
  } catch {
    return {
      radioConfig: defaultRadio,
      headerNavEn: [],
      headerNavSw: [],
      footerNavEn: [],
      footerNavSw: [],
      churchEn: emptyChurch(defaultRadio),
      churchSw: emptyChurch(defaultRadio),
      branchesEn: [],
      branchesSw: [],
    }
  }
}

const defaultTextSize = 110

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()
  const cms = await getLayoutCmsData()

  const churchJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Church',
    name: cms.churchEn.churchName,
    alternateName: cms.churchEn.ministryArmName,
    url: getServerSideURL(),
    telephone: cms.churchEn.contactPhone || undefined,
    email: cms.churchEn.contactEmail || undefined,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '41208 Zuzu (Zinje kwa Pinda, Kawawa Road)',
      postOfficeBoxNumber: 'P.O. Box 2743',
      addressLocality: 'Dodoma',
      addressCountry: 'TZ',
    },
    sameAs: [
      cms.churchEn.youtubeChannelUrl,
      cms.churchEn.facebookUrl,
      cms.churchEn.instagramUrl,
      cms.churchEn.onlineRadioBoxUrl,
    ].filter(Boolean),
  }

  return (
    <html
      style={{ fontSize: defaultTextSize + '%' }}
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(churchJsonLd) }}
        />
      </head>
      <body className="bg-white text-slate-900 antialiased">
        <Providers>
          <InitTheme />
          <RadioProvider config={cms.radioConfig}>
            <AdminBar
              adminBarProps={{
                preview: isEnabled,
              }}
            />

            <Suspense fallback={<div className="h-20 bg-[#FFFFFF] border-b border-[#B8BCC1]/45" />}>
              <ChurchHeader navItemsEn={cms.headerNavEn} navItemsSw={cms.headerNavSw} />
            </Suspense>

            <main>{children}</main>

            <Suspense fallback={<div className="h-40 bg-[#0B5190]" />}>
              <ChurchFooter
                navItemsEn={cms.footerNavEn}
                navItemsSw={cms.footerNavSw}
                churchEn={cms.churchEn}
                churchSw={cms.churchSw}
                branchesEn={cms.branchesEn}
                branchesSw={cms.branchesSw}
              />
            </Suspense>
            <Suspense fallback={null}>
              <VisitorTracker />
            </Suspense>
            <Suspense fallback={null}>
              <SiteTools defaultSize={defaultTextSize} en={cms.churchEn} sw={cms.churchSw} />
            </Suspense>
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
    'Success of Christ Church (Success Chapel), headquartered at 41208 Zuzu (Zinje kwa Pinda, Kawawa Road), P.O. Box 2743, Dodoma. Watch sermons from Rev. Dr. Sako Mayrick, listen to Success Online Radio 24/7, explore Success Bible Institute, and plan your visit.',
}
