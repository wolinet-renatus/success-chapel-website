import { postgresAdapter } from '@payloadcms/db-postgres'
import sharp from 'sharp'
import path from 'path'
import { buildConfig, PayloadRequest } from 'payload'
import { fileURLToPath } from 'url'

import { Announcements } from './collections/Announcements'
import { Books } from './collections/Books'
import { Categories } from './collections/Categories'
import { ChurchBranches } from './collections/ChurchBranches'
import { EventsGallery } from './collections/EventsGallery'
import { Events } from './collections/Events'
import { GivingRecords } from './collections/GivingRecords'
import { Media } from './collections/Media'
import { PageViews } from './collections/PageViews'
import { Ministries } from './collections/Ministries'
import { Pages } from './collections/Pages'
import { Posts } from './collections/Posts'
import { PrayerRequests } from './collections/PrayerRequests'
import { Sermons } from './collections/Sermons'
import { Testimonies } from './collections/Testimonies'
import { Users } from './collections/Users'
import { Footer } from './Footer/config'
import { BibleInstitute } from './globals/BibleInstitute'
import { ChurchSettings } from './globals/ChurchSettings'
import { RadioSettings } from './globals/RadioSettings'
import { Header } from './Header/config'
import { plugins } from './plugins'
import { defaultLexical } from '@/fields/defaultLexical'
import { getServerSideURL } from './utilities/getURL'
import { syncDatabaseOnInit } from './utilities/syncDatabaseOnInit'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    meta: {
      titleSuffix: ' — Success Chapel CMS',
      icons: [
        {
          rel: 'icon',
          type: 'image/png',
          url: '/favicon-32x32.png',
        },
      ],
    },
    components: {
      Nav: '@/components/admin/SuccessChapelNav',
      // Payload renders header actions in reverse order, before the account link.
      actions: [
        '@/components/admin/AccountMenu',
        '@/components/admin/Notifications',
        '@/components/admin/VisitWebsite',
      ],
      beforeLogin: ['@/components/BeforeLogin'],
      afterLogin: ['@/components/AfterLogin'],
      graphics: {
        Logo: '@/components/admin/AdminLogo',
        Icon: '@/components/admin/AdminIcon',
      },
      views: {
        dashboard: {
          Component: '@/components/admin/SuccessChapelDashboard',
        },
      },
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
    user: Users.slug,
    livePreview: {
      breakpoints: [
        {
          label: 'Mobile',
          name: 'mobile',
          width: 375,
          height: 667,
        },
        {
          label: 'Tablet',
          name: 'tablet',
          width: 768,
          height: 1024,
        },
        {
          label: 'Desktop',
          name: 'desktop',
          width: 1440,
          height: 900,
        },
      ],
    },
  },
  // This config helps us configure global or default features that the other editors can inherit
  editor: defaultLexical,
  db: postgresAdapter({
    migrationDir: path.resolve(dirname, 'migrations'),
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  onInit: async (payload) => {
    await syncDatabaseOnInit(payload)
  },
  collections: [
    Pages,
    Posts,
    Media,
    Categories,
    Users,
    ChurchBranches,
    Sermons,
    Books,
    Events,
    EventsGallery,
    Ministries,
    Announcements,
    PrayerRequests,
    Testimonies,
    GivingRecords,
    PageViews,
  ],
  cors: [
    getServerSideURL(),
    'https://successchapel.or.tz',
    'https://www.successchapel.or.tz',
    'https://scw.wolinet.com',
  ].filter(Boolean),
  csrf: [
    getServerSideURL(),
    'https://successchapel.or.tz',
    'https://www.successchapel.or.tz',
    'https://scw.wolinet.com',
  ].filter(Boolean),
  globals: [Header, Footer, ChurchSettings, RadioSettings, BibleInstitute],
  localization: {
    locales: [
      { label: 'English', code: 'en' },
      { label: 'Kiswahili', code: 'sw' },
    ],
    defaultLocale: 'en',
    fallback: true,
  },
  plugins,
  secret: process.env.PAYLOAD_SECRET,
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  jobs: {
    access: {
      run: ({ req }: { req: PayloadRequest }): boolean => {
        // Allow logged in users to execute this endpoint (default)
        if (req.user) return true

        const secret = process.env.CRON_SECRET
        if (!secret) return false

        // If there is no logged in user, then check
        // for the Vercel Cron secret to be present as an
        // Authorization header:
        const authHeader = req.headers.get('authorization')
        return authHeader === `Bearer ${secret}`
      },
    },
    tasks: [],
  },
})
