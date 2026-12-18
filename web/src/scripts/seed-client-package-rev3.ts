import 'dotenv/config'
import fs from 'fs'
import path from 'path'
import { getPayload } from 'payload'
import configPromise from '../payload.config'

/**
 * Revision 3 Master Content Package Seeder (17 December 2026)
 * Feeds 100% of verified client inputs from docs/Response to the Development Report 1.md
 * into Payload CMS Globals & Collections (EN + SW), removes legacy placeholders/unauthorized phones,
 * uploads the exact 937x1226 official portrait, and syncs real YouTube sermons from UCBPJ7RSGNF3pYoPXw09CcRw.
 */

const YOUTUBE_CHANNEL_ID = 'UCBPJ7RSGNF3pYoPXw09CcRw'

// Real fallback sermons captured directly from https://www.youtube.com/feeds/videos.xml?channel_id=UCBPJ7RSGNF3pYoPXw09CcRw
const FALLBACK_REAL_SERMONS = [
  {
    videoId: '3oFDxKuqlqI',
    title: 'SHILINGI ILIYOPOTEA',
    published: '2026-12-14T11:09:51Z',
    scripture: 'Mwanzo 8:22 · Yohana 1:12 · Luka 15:1-23 · 1 Yohana 1:7',
    language: 'sw' as const,
    topics: ['faith', 'stewardship'] as ('faith' | 'stewardship')[],
  },
  {
    videoId: 'jsroUL_UwHY',
    title: 'NINAFUNGA 2026 VIZURI NAINGIA 2027 KWA NGUVU',
    published: '2026-12-14T05:28:50Z',
    scripture: 'Isaya 43:18-19 · Yeremia 29:11 · Zaburi 90:12 · Wafilipi 3:13-14',
    language: 'sw' as const,
    topics: ['faith', 'prayer'] as ('faith' | 'prayer')[],
  },
  {
    videoId: 'rxyKIXbqlYM',
    title: 'THE LOST COIN',
    published: '2026-12-13T09:00:00Z',
    scripture: 'Luke 15:1-10 · 1 John 1:7',
    language: 'en' as const,
    topics: ['faith', 'stewardship'] as ('faith' | 'stewardship')[],
  },
  {
    videoId: 'xBSVMZvemzM',
    title: 'Damu ya Yesu inaponya Moyo uliovunjika',
    published: '2026-12-12T09:00:00Z',
    scripture: 'Zaburi 147:3 · Ufunuo 12:11 · Isaya 61:1-3 · Yohana 14:27',
    language: 'sw' as const,
    topics: ['healing', 'prayer'] as ('healing' | 'prayer')[],
  },
  {
    videoId: 'V5xDT5ZGsWc',
    title: 'DAMU YA YESU INALINDA FAMILIA, NDOA NA WATOTO',
    published: '2026-12-10T09:00:00Z',
    scripture: 'Kutoka 12:13 · Yoshua 24:15 · Isaya 54:13 · Zaburi 91:10-11',
    language: 'sw' as const,
    topics: ['family', 'prayer'] as ('family' | 'prayer')[],
  },
  {
    videoId: 'GluET-s1GrY',
    title: 'Kushinda Dhambi',
    published: '2026-12-07T09:00:00Z',
    scripture: 'Yakobo 4:7 · Waebrania 12:4 · 1 Yohana 1:7',
    language: 'sw' as const,
    topics: ['faith'] as 'faith'[],
  },
  {
    videoId: '9B4jEfGSoiU',
    title: 'UFALME WA MUNGU - 1',
    published: '2026-12-06T09:00:00Z',
    scripture: 'Mathayo 6:33 · Wakolosai 1:13',
    language: 'sw' as const,
    topics: ['faith', 'leadership'] as ('faith' | 'leadership')[],
  },
  {
    videoId: 'EbfsXNV--Xo',
    title: 'The Kingdom of God',
    published: '2026-12-06T08:00:00Z',
    scripture: 'Matthew 6:33 · Colossians 1:13 · Romans 14:17 · John 3:3',
    language: 'en' as const,
    topics: ['faith', 'leadership'] as ('faith' | 'leadership')[],
  },
  {
    videoId: 'ET-nKbYQV-U',
    title: 'Naomba Roho ya Hekima na Maarifa na Ubora Nitawale',
    published: '2026-12-03T09:00:00Z',
    scripture: 'Danieli 12:3 · 1 Wakorintho 1:30 · Mithali 9:10',
    language: 'sw' as const,
    topics: ['prayer', 'leadership'] as ('prayer' | 'leadership')[],
  },
  {
    videoId: 'pC9uqsnr1EE',
    title: 'Sitainama kwa Adui',
    published: '2026-12-02T09:00:00Z',
    scripture: 'Danieli 3:17-18 · Ayubu 1:21',
    language: 'sw' as const,
    topics: ['faith', 'prayer'] as ('faith' | 'prayer')[],
  },
  {
    videoId: 'pPxgAacVMps',
    title: 'Vita ni vya Bwana',
    published: '2026-12-01T09:00:00Z',
    scripture: '1 Samweli 17:47 · Kutoka 14:13-14 · Zaburi 35:1',
    language: 'sw' as const,
    topics: ['faith', 'prayer'] as ('faith' | 'prayer')[],
  },
  {
    videoId: 'NFwtiox1DCg',
    title: 'Siri za Ustawi',
    published: '2026-11-30T09:00:00Z',
    scripture: '3 Yohana 1:2 · Kumbukumbu la Torati 8:18 · Kutoka 23:25-26',
    language: 'sw' as const,
    topics: ['stewardship', 'faith'] as ('stewardship' | 'faith')[],
  },
  {
    videoId: 'am6INUMEc2M',
    title: 'Mysteries Of Prosperity',
    published: '2026-11-29T09:00:00Z',
    scripture: '3 John 1:2 · Deuteronomy 8:18 · Exodus 23:25-26',
    language: 'en' as const,
    topics: ['stewardship', 'faith'] as ('stewardship' | 'faith')[],
  },
  {
    videoId: 'aaDDmb299zI',
    title: 'Ustawi Katika Nyakati Ngumu',
    published: '2026-11-22T09:00:00Z',
    scripture: 'Yoshua 1:8-9 · 3 Yohana 1:2 · 1 Mambo ya Nyakati 4:9-10 · Marko 11:23',
    language: 'sw' as const,
    topics: ['stewardship', 'faith'] as ('stewardship' | 'faith')[],
  },
  {
    videoId: 'rgyAd9bRBVM',
    title: 'Prosperity in Hard Times',
    published: '2026-11-22T08:00:00Z',
    scripture: '3 John 1:2 · Deuteronomy 8:18 · Joshua 1:8-9 · Mark 11:23 · 1 Chronicles 4:9-10',
    language: 'en' as const,
    topics: ['stewardship', 'faith'] as ('stewardship' | 'faith')[],
  },
]

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72)
}

function decodeXml(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim()
}

// Verbatim Senior Pastor Welcome Statement (§5.1 — DO NOT ALTER A SINGLE WORD)
const FULL_WELCOME_STATEMENT_EN = `Grace, peace, and the overwhelming love of our Lord Jesus Christ be multiplied unto you.

From the deepest part of my heart, I welcome you to Success of Christ Ministries—a family born out of prayer, sustained by grace, and anchored in the unshakable truth that with God, all things are possible by faith (Luke 9:23). Whether you are stepping through our doors for the very first time, tuning in from across the globe, or searching for a place where your soul can finally breathe, please know this: you are not here by accident. You are home.

What began as a humble home fellowship has blossomed into a vibrant spiritual sanctuary because of one burning passion—to help people experience the living, breathing reality of Jesus Christ, rather than the empty weight of man-made religion. We know that life carries heavy burdens, quiet tears, and unanswered questions. That is why we have built a safe, loving, and inclusive home where people from every walk of life are embraced without judgment, healed by the power of the Holy Spirit, and empowered to know Jesus personally.

At the very heartbeat of our ministry is the sacred, urgent call of our Savior in Matthew 28:19–20: “Go therefore and make disciples of all the nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit, teaching them to observe all things that I have commanded you; and lo, I am with you always, even to the end of the age.”

We do not take this mandate lightly. Every soul matters to God, and every life carries a divine blueprint. Our vision is to raise a family of believers who are not merely spectators in the pews, but true disciples—men, women, and youth equipped to hear the voice of God for themselves and walk in sustainable, holistic success: spiritually, financially, and in divine health, all to the glory of God.

When you walk with us, we don’t just want you to attend church; we want to walk beside you until Christ is formed in you. We are committed to baptizing you into new life, grounding you in the uncompromised Word of God, and sending you back into your family, your workplace, and the nations carrying the undeniable fragrance and victory of Christ. Come as you are—with your hopes, your scars, your dreams, and your family. Let us worship together, grow together, and carry the light of the Gospel to the ends of the earth, resting in His promise that He is with us always. Welcome to the family. Welcome to your season of supernatural growth and true success in Christ.`

const ZONE3_WELCOME_EXCERPT_EN = `Grace, peace, and the overwhelming love of our Lord Jesus Christ be multiplied unto you. From the deepest part of my heart, I welcome you to Success of Christ Ministries — a family born out of prayer, sustained by grace, and anchored in the unshakable truth that with God, all things are possible by faith (Luke 9:23). Whether you are stepping through our doors for the very first time, tuning in from across the globe, or searching for a place where your soul can finally breathe, please know this: you are not here by accident. You are home.`

const FOUNDERS_STORY_EN = `Success of Christ Church did not begin with a building. It began in 2019 in Dar es Salaam — a small home fellowship of believers who met, prayed, and refused to stop believing that all things are possible by faith. In the Lord’s timing the work moved to Dodoma, where again it started as a home fellowship — the seed being planted afresh in a new city. In 2022 that fellowship moved into its present headquarters at Nzinje Zuzu, Dodoma, and the home fellowship became a church with a city-wide call.

From the beginning our conviction has been simple: God does not save people to make them religious — He saves them to make them whole. That is why our vision speaks of believers who prosper spiritually, financially and in health. We preach the whole Gospel for the whole person: the soul reconciled to God, the family restored, the work of your hands blessed, the body healed.

Today the Lord has grown this seed beyond one room: services every Wednesday, Friday and Sunday; a branch in Dar es Salaam — where it all began; branches planned for Mbeya, Arusha and Mwanza; sermons reaching the nations through YouTube in English and Kiswahili; the Word going out around the clock on Success Online Radio; and, now, Success Bible Institute — raising pastors and workers for Tanzania and East Africa.

Whether you are reading this in Dodoma, in Dar es Salaam, or on another continent: there is a place for you in this family. Come and see. All things are possible by faith.`

async function seedRev3() {
  const payload = await getPayload({ config: configPromise })
  console.log('[rev3-seed] Applying Revision 3 Client Content Package to PostgreSQL...')

  // 1. Upload Official 937x1226 Portrait (welcome-photo.jpg)
  const welcomePhotoPath = path.resolve(process.cwd(), 'public/images/church/welcome-photo.jpg')
  let welcomePhotoId: number | string | null = null
  if (fs.existsSync(welcomePhotoPath)) {
    const existing = await payload.find({
      collection: 'media',
      where: { filename: { equals: 'welcome-photo.jpg' } },
      limit: 1,
    })
    if (existing.docs.length > 0) {
      welcomePhotoId = existing.docs[0].id
      console.log('[rev3-seed] Reusing uploaded official portrait media id:', welcomePhotoId)
    } else {
      const buf = fs.readFileSync(welcomePhotoPath)
      const created = await payload.create({
        collection: 'media',
        data: {
          alt: 'Rev. Dr. Sako Mayrick — General Overseer & Senior Pastor, Success of Christ Ministries (Success Chapel)',
        },
        file: {
          data: buf,
          mimetype: 'image/jpeg',
          name: 'welcome-photo.jpg',
          size: buf.byteLength,
        },
      })
      welcomePhotoId = created.id
      console.log('[rev3-seed] Uploaded official 937x1226 portrait media id:', welcomePhotoId)
    }
  }

  // 2. Enforce Strict Two-Phone-Number Rule on Users table (purge any +255 754...)
  const allUsers = await payload.find({ collection: 'users', limit: 100 })
  for (const u of allUsers.docs) {
    if (u.phone && u.phone.includes('754')) {
      await payload.update({
        collection: 'users',
        id: u.id,
        data: {
          phone: u.email === 'admin@successchapel.or.tz' ? '+255 758 531 973' : '',
        },
      })
    }
  }
  console.log('[rev3-seed] Sanitized users phone numbers (zero unauthorized numbers)')

  // 3. Header & Footer Globals (EN + SW — includes Bible School & Visit)
  const headerNavEn = [
    { link: { type: 'custom' as const, url: '/about', label: 'About' } },
    { link: { type: 'custom' as const, url: '/sermons', label: 'Watch' } },
    { link: { type: 'custom' as const, url: '/radio', label: 'Radio' } },
    { link: { type: 'custom' as const, url: '/events', label: 'Events' } },
    { link: { type: 'custom' as const, url: '/ministries', label: 'Ministries' } },
    { link: { type: 'custom' as const, url: '/bible-school', label: 'Bible School' } },
    { link: { type: 'custom' as const, url: '/visit', label: 'Visit' } },
  ]
  const headerNavSw = [
    { link: { type: 'custom' as const, url: '/about?lang=sw', label: 'Kuhusu' } },
    { link: { type: 'custom' as const, url: '/sermons?lang=sw', label: 'Mahubiri' } },
    { link: { type: 'custom' as const, url: '/radio?lang=sw', label: 'Redio' } },
    { link: { type: 'custom' as const, url: '/events?lang=sw', label: 'Matukio' } },
    { link: { type: 'custom' as const, url: '/ministries?lang=sw', label: 'Huduma' } },
    { link: { type: 'custom' as const, url: '/bible-school?lang=sw', label: 'Chuo cha Biblia' } },
    { link: { type: 'custom' as const, url: '/visit?lang=sw', label: 'Tutembelee' } },
  ]

  await payload.updateGlobal({
    slug: 'header',
    locale: 'en',
    data: { navItems: headerNavEn },
    context: { disableRevalidate: true },
  })
  await payload.updateGlobal({
    slug: 'header',
    locale: 'sw',
    data: { navItems: headerNavSw },
    context: { disableRevalidate: true },
  })

  const footerNavEn = [
    { link: { type: 'custom' as const, url: '/visit', label: 'Plan Your Visit' } },
    { link: { type: 'custom' as const, url: '/about', label: 'About & Statement of Faith' } },
    { link: { type: 'custom' as const, url: '/bible-school', label: 'Success Bible Institute' } },
    { link: { type: 'custom' as const, url: '/ministries', label: 'Ministries' } },
    { link: { type: 'custom' as const, url: '/sermons', label: 'Sermon Library' } },
    { link: { type: 'custom' as const, url: '/radio', label: 'Success Online Radio' } },
    { link: { type: 'custom' as const, url: '/events', label: 'Events Calendar' } },
    { link: { type: 'custom' as const, url: '/community', label: 'Community & Prayer' } },
    { link: { type: 'custom' as const, url: '/give', label: 'Give' } },
  ]
  const footerNavSw = [
    { link: { type: 'custom' as const, url: '/visit?lang=sw', label: 'Panga Kutembelea' } },
    { link: { type: 'custom' as const, url: '/about?lang=sw', label: 'Kuhusu & Tamko la Imani' } },
    { link: { type: 'custom' as const, url: '/bible-school?lang=sw', label: 'Chuo cha Biblia (SBI)' } },
    { link: { type: 'custom' as const, url: '/ministries?lang=sw', label: 'Huduma za Kanisa' } },
    { link: { type: 'custom' as const, url: '/sermons?lang=sw', label: 'Maktaba ya Mahubiri' } },
    { link: { type: 'custom' as const, url: '/radio?lang=sw', label: 'Success Online Radio' } },
    { link: { type: 'custom' as const, url: '/events?lang=sw', label: 'Kalenda ya Matukio' } },
    { link: { type: 'custom' as const, url: '/community?lang=sw', label: 'Jamii na Maombi' } },
    { link: { type: 'custom' as const, url: '/give?lang=sw', label: 'Toa Sadaka' } },
  ]

  await payload.updateGlobal({
    slug: 'footer',
    locale: 'en',
    data: { navItems: footerNavEn },
    context: { disableRevalidate: true },
  })
  await payload.updateGlobal({
    slug: 'footer',
    locale: 'sw',
    data: { navItems: footerNavSw },
    context: { disableRevalidate: true },
  })
  console.log('[rev3-seed] Updated Header & Footer globals (EN + SW)')

  // 4. ChurchBranches — Verified Dodoma HQ, Dar es Salaam (Kitunda Machimbo), and individual 2027 planned branches
  const existingBranches = await payload.find({ collection: 'church-branches', limit: 50 })
  for (const b of existingBranches.docs) {
    if (b.slug === '2027-expansion' || b.slug === 'expansion-2027') {
      await payload.delete({ collection: 'church-branches', id: b.id })
    }
  }

  const branchSpecs = [
    {
      slug: 'dodoma-hq',
      city: 'Dodoma',
      status: 'headquarters' as const,
      campusPastor: 'Rev. Dr. Sako Mayrick',
      phone: '+255 758 531 973',
      whatsapp: '+255 758 531 973',
      email: 'info@successchapel.or.tz',
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Success+Chapel+NZINJE+Dodoma+00255',
      googleMapsEmbedUrl:
        'https://www.google.com/maps?q=Success+Chapel,+NZINJE,+Dodoma+00255&output=embed',
      en: {
        name: 'Headquarters — Nzinje Zuzu, Dodoma',
        address: '41208 Zuzu (Zinje kwa Pinda, Kawawa Road), P.O. Box 2743, Dodoma',
        serviceTimes: [
          { day: 'sunday' as const, time: 'Every Sunday', label: 'Sunday Worship Service' },
          { day: 'wednesday' as const, time: 'Every Wednesday', label: 'Midweek Word & Prayer' },
          { day: 'friday' as const, time: 'Every Friday', label: 'Friday Prayer & Ministry' },
        ],
      },
      sw: {
        name: 'Makao Makuu — Nzinje Zuzu, Dodoma',
        address: '41208 Zuzu (Zinje kwa Pinda, Barabara ya Kawawa), S.L.P 2743, Dodoma',
        serviceTimes: [
          { day: 'sunday' as const, time: 'Kila Jumapili', label: 'Ibada ya Jumapili' },
          { day: 'wednesday' as const, time: 'Kila Jumatano', label: 'Ibada ya Neno na Maombi' },
          { day: 'friday' as const, time: 'Kila Ijumaa', label: 'Ibada ya Maombi na Huduma' },
        ],
      },
    },
    {
      slug: 'dar-es-salaam',
      city: 'Dar es Salaam',
      status: 'active' as const,
      campusPastor: 'Pastor Ayubu Machimo',
      phone: '+255 785 403 076',
      whatsapp: '+255 785 403 076',
      email: 'successofchristchurch19@gmail.com',
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Kitunda+Machimbo+Dar+es+Salaam',
      googleMapsEmbedUrl: 'https://www.google.com/maps?q=Kitunda+Machimbo,+Dar+es+Salaam&output=embed',
      en: {
        name: 'Dar es Salaam Branch — Kitunda Machimbo',
        address: 'Kitunda Machimbo, Dar es Salaam',
        serviceTimes: [
          { day: 'sunday' as const, time: 'Every Sunday', label: 'Sunday Worship Service' },
          { day: 'wednesday' as const, time: 'Every Wednesday', label: 'Midweek Fellowship' },
          { day: 'friday' as const, time: 'Every Friday', label: 'Friday Prayer Service' },
        ],
      },
      sw: {
        name: 'Tawi la Dar es Salaam — Kitunda Machimbo',
        address: 'Kitunda Machimbo, Dar es Salaam',
        serviceTimes: [
          { day: 'sunday' as const, time: 'Kila Jumapili', label: 'Ibada ya Jumapili' },
          { day: 'wednesday' as const, time: 'Kila Jumatano', label: 'Ushirika wa Katikati ya Wiki' },
          { day: 'friday' as const, time: 'Kila Ijumaa', label: 'Ibada ya Maombi' },
        ],
      },
    },
    {
      slug: 'mbeya',
      city: 'Mbeya',
      status: 'planned' as const,
      campusPastor: '',
      phone: '+255 758 531 973',
      whatsapp: '+255 758 531 973',
      email: 'info@successchapel.or.tz',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mbeya+Tanzania',
      googleMapsEmbedUrl: '',
      en: {
        name: 'Mbeya Branch (Planned 2027)',
        address: 'Mbeya Region, Tanzania — Launching under the 2027 National Expansion Plan',
        serviceTimes: [],
      },
      sw: {
        name: 'Tawi la Mbeya (Mpango wa 2027)',
        address: 'Mkoa wa Mbeya, Tanzania — Katika Mpango wa Upanuzi wa 2027',
        serviceTimes: [],
      },
    },
    {
      slug: 'arusha',
      city: 'Arusha',
      status: 'planned' as const,
      campusPastor: '',
      phone: '+255 758 531 973',
      whatsapp: '+255 758 531 973',
      email: 'info@successchapel.or.tz',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Arusha+Tanzania',
      googleMapsEmbedUrl: '',
      en: {
        name: 'Arusha Branch (Planned 2027)',
        address: 'Arusha Region, Tanzania — Launching under the 2027 National Expansion Plan',
        serviceTimes: [],
      },
      sw: {
        name: 'Tawi la Arusha (Mpango wa 2027)',
        address: 'Mkoa wa Arusha, Tanzania — Katika Mpango wa Upanuzi wa 2027',
        serviceTimes: [],
      },
    },
    {
      slug: 'mwanza',
      city: 'Mwanza',
      status: 'planned' as const,
      campusPastor: '',
      phone: '+255 758 531 973',
      whatsapp: '+255 758 531 973',
      email: 'info@successchapel.or.tz',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mwanza+Tanzania',
      googleMapsEmbedUrl: '',
      en: {
        name: 'Mwanza Branch (Planned 2027)',
        address: 'Mwanza Region, Tanzania — Launching under the 2027 National Expansion Plan',
        serviceTimes: [],
      },
      sw: {
        name: 'Tawi la Mwanza (Mpango wa 2027)',
        address: 'Mkoa wa Mwanza, Tanzania — Katika Mpango wa Upanuzi wa 2027',
        serviceTimes: [],
      },
    },
  ]

  for (const spec of branchSpecs) {
    const found = await payload.find({
      collection: 'church-branches',
      where: { slug: { equals: spec.slug } },
      limit: 1,
    })
    let id: number | string
    if (found.docs.length > 0) {
      id = found.docs[0].id
      await payload.update({
        collection: 'church-branches',
        id,
        locale: 'en',
        data: {
          name: spec.en.name,
          city: spec.city,
          address: spec.en.address,
          status: spec.status,
          campusPastor: spec.campusPastor,
          phone: spec.phone,
          whatsapp: spec.whatsapp,
          email: spec.email,
          googleMapsUrl: spec.googleMapsUrl,
          googleMapsEmbedUrl: spec.googleMapsEmbedUrl,
          serviceTimes: spec.en.serviceTimes,
        },
      })
    } else {
      const created = await payload.create({
        collection: 'church-branches',
        locale: 'en',
        data: {
          slug: spec.slug,
          name: spec.en.name,
          city: spec.city,
          address: spec.en.address,
          status: spec.status,
          campusPastor: spec.campusPastor,
          phone: spec.phone,
          whatsapp: spec.whatsapp,
          email: spec.email,
          googleMapsUrl: spec.googleMapsUrl,
          googleMapsEmbedUrl: spec.googleMapsEmbedUrl,
          serviceTimes: spec.en.serviceTimes,
        },
      })
      id = created.id
    }
    await payload.update({
      collection: 'church-branches',
      id,
      locale: 'sw',
      data: {
        name: spec.sw.name,
        address: spec.sw.address,
        serviceTimes: spec.sw.serviceTimes,
      },
    })
  }
  console.log('[rev3-seed] Updated ChurchBranches (Dodoma HQ, Dar es Salaam Kitunda Machimbo, Mbeya, Arusha, Mwanza)')

  // 5. ChurchSettings Global (EN + SW — 100% Revision-3 Client Content)
  await payload.updateGlobal({
    slug: 'church-settings',
    locale: 'en',
    data: {
      churchName: 'Success of Christ Church (Success Chapel)',
      ministryArmName: 'Success of Christ Ministries',
      registrationInfo:
        'Registered under CAP. 337 of the Laws of Tanzania (Reg. No. 22292) · Member of CPCT',
      postalAddress: 'P.O. Box 2743, Dodoma, Tanzania',
      tagline: '“All things are possible by faith” — Luke 9:23',
      aboutStory:
        'Success of Christ Church — Success Chapel — began in 2019 in Dar es Salaam as a home fellowship. The work then moved to Dodoma, where it again took root as a home fellowship, before moving to its current headquarters at Nzinje Zuzu, Dodoma, in 2022. From those beginnings the church has grown into a family with services every Wednesday, Friday and Sunday, a branch in Dar es Salaam, and new branches planned for Mbeya, Arusha and Mwanza by 2027 — while reaching the world through its YouTube sermons and 24/7 online radio.',
      foundersStoryHeading: "From the Founder's Heart",
      foundersStoryBody: FOUNDERS_STORY_EN,
      foundersStoryAttribution:
        'Rev. Dr. Sako Mayrick — General Overseer & Senior Pastor, Success of Christ Church',
      visionText:
        'To raise a family of inclusive believers, empowered to know Jesus in person and to prosper spiritually, financially and in health — to the glory of God.',
      missionText:
        'To raise members of the body of Christ with the ability and capability to hear the voice of God, for sustainable success in every area of life. We help people experience Christ rather than man’s creation of religion — so they grow strong in Christ and carry the Christ-experience to the world.',
      coreValues: [
        {
          title: 'Faith',
          description:
            '“All things are possible by faith” (Luke 9:23) — we believe God, expect His answer, and act on His Word.',
        },
        {
          title: 'The Word',
          description:
            'The Bible is God’s Word — preached plainly, taught deeply, and applied to real life.',
        },
        {
          title: 'Family',
          description:
            'An inclusive family: every age, background and walk of life finds a home and a place to grow.',
        },
        {
          title: 'Wholeness',
          description: 'Salvation that reaches the whole person — spirit, finances, and health.',
        },
        {
          title: 'Prayer',
          description:
            'Personal sharing of Christ, fervent prayer, and inviting friends — every member a witness.',
        },
        {
          title: 'Equipping',
          description:
            'Every member discipled and deployed — through ministries, service teams and Success Bible Institute.',
        },
      ],
      governanceHeading: 'Leadership & Governance',
      governanceBody:
        'The governance of the church comprises the Registered Board of Trustees of Success of Christ Ministries and the local Church Board, which together oversee the church’s finances and administration. The ministry is led day to day by the General Overseer & Senior Pastor, Rev. Dr. Sako Mayrick, supported by the pastoral and ministry teams — including the leadership of the Dar es Salaam branch at Kitunda Machimbo under Pastor Ayubu Machimo.',
      communityOverview:
        'Christ never guaranteed us a smooth ride to heaven; there may be tough times of pain or crisis, yet you do not have to walk it alone. Our pastoral staff and intercessory team are here to stand with you in confidential prayer and face-to-face ministry, building loving communities across Tanzania and the nations.',
      pillarsOfFaith: [
        { title: 'Word of God', scripture: 'John 1:1-5 · 2 Timothy 3:16' },
        { title: 'Salvation & Righteousness by Faith', scripture: 'John 3:16 · John 1:12 · Hebrews 12:14' },
        { title: 'Stewardship', scripture: 'Matthew 28:18-20 · Exodus 23:25-26 · Proverbs 27:23' },
        { title: 'Dreams & Vision', scripture: 'Job 33:14-18 · Acts 2:17' },
        { title: 'Prayer', scripture: 'Matthew 18:18-19 · Matthew 6:5-18' },
        { title: 'Sanctification', scripture: '1 Thessalonians 5:23 · Hebrews 12:14 · Philippians 3:12-14' },
        { title: 'Wisdom', scripture: 'Job 28:28 · Proverbs 1:7 · 1 Corinthians 1:30' },
        { title: 'Marriage', scripture: 'Genesis 2:18 · Ephesians 5:22-27' },
        { title: 'Baptism', scripture: 'Matthew 28:18 · Romans 6:4 · Acts 1:8' },
        { title: 'Holy Eucharist', scripture: 'John 6:53-54 · Matthew 26:26-29 · 1 Corinthians 11:27-28' },
        { title: 'Healings', scripture: 'Mark 6:13 · James 5:14 · Mark 16:15-20' },
        { title: 'Resurrection', scripture: 'Acts 1:11 · 1 Thessalonians 4:16-18' },
      ],
      statementOfFaith: [
        {
          heading: 'The Holy Scriptures',
          body: 'We believe the Bible is the inspired, trustworthy Word of God — our final authority in faith and conduct.',
        },
        {
          heading: 'The Triune God',
          body: 'We believe in one God, eternally existing in three persons: Father, Son and Holy Spirit.',
        },
        {
          heading: 'Jesus Christ Our Lord',
          body: 'We believe in the deity, lordship, death, resurrection and return of our Lord Jesus Christ.',
        },
        {
          heading: 'Salvation by Grace Through Faith',
          body: 'We believe salvation is by grace through faith in Jesus Christ — not by works.',
        },
        {
          heading: 'The Person and Work of the Holy Spirit',
          body: 'We believe in the person and present work of the Holy Spirit — empowering believers for worship, witness and holy living.',
        },
        {
          heading: 'The Church',
          body: 'We believe the Church is one family of all believers, called to worship, discipleship, fellowship and evangelism.',
        },
        {
          heading: 'Holistic Kingdom Blessing',
          body: 'We believe God still saves, heals, delivers and prospers His people today — spiritually, financially and in health — to the glory of God.',
        },
      ],
      legalStatusSummary:
        'Success of Christ Church (SCC) is duly registered under CAP. 337 of the Laws of Tanzania by the Ministry of Home Affairs (Registration No. 22292) and is a member institution of the Council of Pentecostal Churches of Tanzania (CPCT).',
      ministryObjectives: [
        { objective: 'Spread the Gospel of our Lord Jesus Christ in Tanzania and worldwide.' },
        { objective: 'Establish self-governing local churches and ministries across Tanzania and abroad.' },
        { objective: 'Nurture holistic personal growth — spiritual, financial, and in divine health.' },
        { objective: 'Train and equip pastors and lay ministers through Success Bible Institute.' },
        { objective: 'Establish and operate community social services, education, and compassionate outreach.' },
        { objective: 'Provide Christian fellowship, prayer, and pastoral care to families and communities.' },
      ],
      pastorWelcome: {
        pastorName: 'Rev. Dr. Sako Mayrick',
        pastorTitle:
          'General Overseer & Senior Pastor, Success of Christ Ministries (Success Chapel)',
        greetingHeading: 'Welcome Home to Success of Christ Ministries',
        greetingSummary: ZONE3_WELCOME_EXCERPT_EN,
        fullWelcomeStatement: FULL_WELCOME_STATEMENT_EN,
        signOffLine: 'With love and blessings in His service,',
        pastorBio:
          'Rev. Dr. Sako Mayrick is the General Overseer and Senior Pastor of Success of Christ Ministries (Success Chapel), headquartered at Nzinje Zuzu, Dodoma, Tanzania. Called to plant the work in Dar es Salaam in 2019 and to lead its establishment in Dodoma, he shepherds the church’s Wednesday, Friday and Sunday services and oversees its growing network of branches and digital ministries: the YouTube channel “Rev. Dr. Sako Mayrick – Success Chapel”, the 24/7 Success Online Radio, and Success Bible Institute, which trains pastors and lay ministers for Tanzania and East Africa.',
        ...(welcomePhotoId ? { pastorPhoto: welcomePhotoId } : {}),
      },
      heroSlides: [
        {
          badge: 'Services every Wednesday, Friday & Sunday · Nzinje Zuzu, Dodoma & Kitunda Machimbo, Dar es Salaam',
          title: 'Welcome home.',
          highlight: 'Success Chapel',
          subtitle:
            'Success of Christ Church — “All things are possible by faith” (Luke 9:23). Raising a family of inclusive believers empowered to know Jesus in person and prosper spiritually, financially, and in health.',
          fallbackImagePath: '/images/church/hero-worship.jpg',
        },
        {
          badge: 'Biblical Teaching · English & Kiswahili · Dodoma & Dar es Salaam',
          title: 'Messages that',
          highlight: 'Build Faith',
          subtitle:
            'Watch weekly teachings from Rev. Dr. Sako Mayrick online or join our sanctuary at Nzinje Zuzu, Dodoma and Kitunda Machimbo, Dar es Salaam.',
          fallbackImagePath: '/images/church/hero-preaching.jpg',
        },
        {
          badge: 'Success Bible Institute · Tuition-Free · In Class or Online',
          title: 'Train for',
          highlight: 'The Call',
          subtitle:
            'Certificate and Diploma in Christian Theology equipping pastors and lay ministers across Tanzania and East Africa.',
          fallbackImagePath: '/images/church/hero-prayer.jpg',
        },
      ],
      mediaBand: {
        eyebrow: 'Watch & Listen',
        heading: 'Latest Sermon & Online Radio',
        sermonCardIntro:
          'Missed a service? Watch the latest message from Rev. Dr. Sako Mayrick — and browse the full sermon library, in English and Kiswahili.',
        radioCardIntro:
          'Success Online Radio — gospel music and the Word, 24 hours a day, 7 days a week, wherever you are in the world. Tap Listen Live and keep it playing as you browse.',
      },
      nextSteps: {
        eyebrow: 'Take Your Next Step',
        heading: 'Connect, Pray & Grow With Us',
        tiles: [
          {
            title: 'Plan Your Visit',
            description:
              'Join us this Wednesday, Friday or Sunday. Here’s what to expect and how to find us in Dodoma and Dar es Salaam.',
            ctaLabel: 'Plan Your Visit',
            href: '/visit',
          },
          {
            title: 'Prayer Request',
            description:
              'Our pastors and intercessory team would be honoured to stand with you in confidential prayer.',
            ctaLabel: 'Share a Request',
            href: '/#connect',
          },
          {
            title: 'Bible School',
            description:
              'Train for ministry with Success Bible Institute. Certificate & Diploma in Christian Theology — in class or online, tuition-free.',
            ctaLabel: 'Explore SBI',
            href: '/bible-school',
          },
        ],
      },
      visitPage: {
        heroHeading: 'Plan Your Visit',
        heroSubtitle:
          'Join us every Wednesday, Friday, and Sunday at our headquarters in Nzinje Zuzu, Dodoma or our branch in Kitunda Machimbo, Dar es Salaam.',
        whatToExpectHeading: 'What to Expect',
        whatToExpectBody:
          'Come as you are. There is no dress code and no fitting-in test — from the moment you walk through the doors you are welcomed as family. A typical service includes uplifting worship (in English and Kiswahili), a friendly atmosphere, and a relevant, Bible-based message you can apply to your life. Children are cared for in a safe and loving children’s church. Parking and ushers are available; if it is your first time, mention it to an usher or fill the connection card — we would love to say hi.',
        expansionHeading: 'National Expansion — Planned Branches by 2027',
        expansionBody:
          'Under our national expansion plan, Success of Christ Church is preparing to open new branches in Mbeya, Arusha, and Mwanza by 2027. Each campus page is ready with updates as launch dates are announced.',
      },
      sermonsPage: {
        heroHeading: 'Messages That Build Faith',
        heroDescription:
          'Browse sermons and teachings from Rev. Dr. Sako Mayrick — preached at Success Chapel and published in English and Kiswahili. Watch the latest message below, search the archive by title and topic, and subscribe on YouTube so you never miss a service. When the church is live on YouTube, you can join the service right here.',
      },
      ministriesPage: {
        heroHeading: 'Ministries & Service Teams',
        heroDescription:
          'Every member has a place to belong, grow, and serve. Explore our ministry arms across Dodoma, Dar es Salaam, and online, and connect directly with a team.',
      },
      connectSection: {
        eyebrow: 'Connection Card & Prayer',
        heading: "We'd Love to Say Hi",
        description:
          'Have a prayer request, planning your first visit, or want to connect with a ministry? Send us a note — our pastors and intercessory team will stand with you in prayer.',
      },
      livestream: {
        youtubeChannelUrl: 'https://www.youtube.com/@rev.dr.sakomayrick4464',
        youtubeChannelId: YOUTUBE_CHANNEL_ID,
        isLiveNow: false,
        liveStreamUrl: 'https://www.youtube.com/@rev.dr.sakomayrick4464/live',
      },
      givingConfig: {
        givingMode: 'message_based',
        heroHeading: 'Give & Partner With the Ministry',
        heroSubtitle:
          'Giving is an act of worship and faith. Support worship services, outreach, 24/7 radio ministry, and tuition-free Bible training through our official bank account or direct church guidance.',
        whyWeGiveHeading: 'Why We Give',
        whyWeGiveBody:
          'Giving is an act of worship and faith. “Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver” (2 Corinthians 9:7). Your tithes, offerings and gifts fuel worship services, children’s ministry, outreach and church planting across Tanzania, the 24/7 radio ministry, and tuition-free Bible training for future pastors.',
        waysToGive: [
          {
            methodKey: 'bank',
            title: 'Bank Transfer / Deposit',
            description:
              'Transfer or deposit directly to Success of Christ Ministries at CRDB Bank Limited (Account No. 015C784075900, SWIFT: CORUTZTZ for international donors).',
          },
          {
            methodKey: 'message',
            title: 'Send Us a Message (“I Want to Give”)',
            description:
              'If you would like to give, discuss a gift, or need help giving (including mobile money guidance), use the message form below or tap WhatsApp — a member of the church team will guide you personally.',
          },
          {
            methodKey: 'in_person',
            title: 'In Person at Any Campus',
            description:
              'Give in person during any Wednesday, Friday, or Sunday worship service at our Dodoma Headquarters (Nzinje Zuzu) or Dar es Salaam Branch (Kitunda Machimbo).',
          },
        ],
        pastorTrainingHeading: 'Support the Training of a Pastor',
        pastorTrainingBody:
          'Success Bible Institute runs on a faith-based, tuition-free model supported by partners so that financial constraint is never a barrier to biblical training. Your partnership helps equip rural pastors and lay ministers across Tanzania and East Africa with sound doctrine, study materials, and ministry mentorship.',
        ownershipNote:
          'Records of gifts belong strictly to Success of Christ Church (Success Chapel) and are kept confidential. No payment card numbers are ever collected or stored on church servers.',
        phaseTwoNote:
          'Direct automated mobile-money and card checkout is planned as a future Phase-2 enhancement. For immediate mobile-money giving guidance today, message our church team below or via WhatsApp.',
      },
      givingProjects: [
        {
          title: '100 Million to Jesus (2030 Vision)',
          description:
            'Reaching millions with the Gospel through evangelistic outreach, digital broadcasts, YouTube teachings, and 24/7 Success Online Radio.',
        },
        {
          title: 'City of God Project & Prayer House',
          description:
            'Developing our headquarters sanctuary and Prayer House facilities in Dodoma to serve a growing congregation and host national gatherings.',
        },
        {
          title: 'Support the Training of a Pastor (SBI)',
          description:
            'Sustaining tuition-free Certificate and Diploma biblical training for pastors and church workers across Tanzania and East Africa.',
        },
      ],
      bankTransferDetails: {
        bankName: 'CRDB Bank Limited',
        accountName: 'Success of Christ Ministries',
        accountNumber: '015C784075900',
        swiftCode: 'CORUTZTZ',
        branchName: 'Dodoma, Tanzania',
      },
      primaryContact: {
        phone: '+255 758 531 973',
        whatsappNumber: '+255 758 531 973',
        email: 'info@successchapel.or.tz',
        darPhone: '+255 785 403 076',
        darEmail: 'successofchristchurch19@gmail.com',
        address: '41208 Zuzu (Zinje kwa Pinda, Kawawa Road), P.O. Box 2743, Dodoma, Tanzania',
      },
      socialLinks: {
        facebook: 'https://www.facebook.com/sam.meck.9',
        instagram: 'https://www.instagram.com/pastorsako/',
        youtube: 'https://www.youtube.com/@rev.dr.sakomayrick4464',
        whatsapp: 'https://wa.me/255758531973',
        tiktok: '',
      },
    },
    context: { disableRevalidate: true },
  })

  // Kiswahili localization for ChurchSettings
  await payload.updateGlobal({
    slug: 'church-settings',
    locale: 'sw',
    data: {
      registrationInfo:
        'Limesajiliwa chini ya Sheria ya Tanzania CAP. 337 (Usajili Na. 22292) · Mwanachama wa CPCT',
      tagline: '“Yote yanawezekana kwake aaminiye” — Luka 9:23',
      aboutStory:
        'Kanisa la Success of Christ Church — Success Chapel — lilianza mwaka 2019 jijini Dar es Salaam kama ushirika wa nyumbani. Kazi ilihamia Dodoma, ambako pia ilianza kama ushirika wa nyumbani, kabla ya kuhamia Makao Makuu yake ya sasa huko Nzinje Zuzu, Dodoma mwaka 2022. Leo tuna ibada kila Jumatano, Ijumaa na Jumapili, tawi huko Kitunda Machimbo Dar es Salaam, na mpango wa matawi Mbeya, Arusha na Mwanza kufikia 2027.',
      foundersStoryHeading: 'Kutoka Moyoni mwa Mwanzilishi',
      foundersStoryBody: FOUNDERS_STORY_EN,
      foundersStoryAttribution:
        'Rev. Dr. Sako Mayrick — Mwangalizi Mkuu na Mchungaji Kiongozi, Success of Christ Church',
      visionText:
        'Kulea familia ya waamini jumuishi, waliowezeshwa kumjua Yesu binafsi na kufanikiwa kiroho, kifedha na kiafya — kwa utukufu wa Mungu.',
      missionText:
        'Kuwajenga washirika wa mwili wa Kristo wenye uwezo wa kusikia sauti ya Mungu kwa mafanikio endelevu katika kila eneo la maisha — kusaidia watu kumwona Kristo badala ya dini ya wanadamu.',
      coreValues: [
        {
          title: 'Imani',
          description: '“Yote yanawezekana kwake aaminiye” (Luka 9:23) — tunamwamini Mungu na kutenda Neno Lake.',
        },
        {
          title: 'Neno la Mungu',
          description: 'Biblia ni Neno la Mungu — linahubiriwa kwa uwazi, linafundishwa kwa kina na kuishiwa.',
        },
        {
          title: 'Familia',
          description: 'Familia jumuishi ambapo kila rika na historia inapata nyumbani na mahali pa kukua.',
        },
        {
          title: 'Ukamilifu',
          description: 'Wokovu unaogusa mtu mzima — roho, uchumi, na afya.',
        },
        {
          title: 'Maombi',
          description: 'Maombi ya bidii na kushuhudia Kristo — kila mshirika ni shahidi.',
        },
        {
          title: 'Kuandaa Watenda Kazi',
          description: 'Kila mshirika anafundishwa na kutumwa kupitia huduma za kanisa na Chuo cha Biblia (SBI).',
        },
      ],
      governanceHeading: 'Uongozi na Utawala',
      governanceBody:
        'Utawala wa kanisa unajumuisha Bodi ya Wadhamini ya Success of Christ Ministries na Bodi ya Kanisa inayoshughulikia fedha na utawala. Huduma inaongozwa na Mwangalizi Mkuu na Mchungaji Kiongozi Rev. Dr. Sako Mayrick, pamoja na timu ya wachungaji ikiwemo uongozi wa tawi la Dar es Salaam (Kitunda Machimbo) chini ya Mchungaji Ayubu Machimo.',
      communityOverview:
        'Hupaswi kutembea peke yako katika nyakati ngumu. Wachungaji wetu na timu ya maombi wako tayari kusimama nawe katika maombi ya siri na huduma ya ana kwa ana.',
      pastorWelcome: {
        pastorTitle:
          'Mwangalizi Mkuu na Mchungaji Kiongozi, Success of Christ Ministries (Success Chapel)',
        greetingHeading: 'Welcome Home to Success of Christ Ministries',
        greetingSummary: ZONE3_WELCOME_EXCERPT_EN,
        fullWelcomeStatement: FULL_WELCOME_STATEMENT_EN,
        signOffLine: 'With love and blessings in His service,',
        pastorBio:
          'Rev. Dr. Sako Mayrick ni Mwangalizi Mkuu na Mchungaji Kiongozi wa Success of Christ Ministries (Success Chapel), yenye makao makuu Nzinje Zuzu, Dodoma, Tanzania. Anaongoza ibada za Jumatano, Ijumaa na Jumapili pamoja na matawi, YouTube, Success Online Radio na Success Bible Institute.',
      },
      heroSlides: [
        {
          badge: 'Ibada kila Jumatano, Ijumaa na Jumapili · Nzinje Zuzu, Dodoma na Kitunda Machimbo, Dar es Salaam',
          title: 'Karibu nyumbani.',
          highlight: 'Success Chapel',
          subtitle:
            'Kanisa la Mafanikio ya Kristo — “Yote yanawezekana kwake aaminiye” (Luka 9:23). Tunalea familia ya waamini wanaomjua Yesu binafsi na kufanikiwa kiroho, kifedha na kiafya.',
          fallbackImagePath: '/images/church/hero-worship.jpg',
        },
        {
          badge: 'Mafundisho ya Biblia · Kiingereza na Kiswahili · Dodoma na Dar es Salaam',
          title: 'Ujumbe Unaojenga',
          highlight: 'Imani Yako',
          subtitle:
            'Tazama mafundisho ya Rev. Dr. Sako Mayrick mtandaoni au jiunge nasi Nzinje Zuzu Dodoma na Kitunda Machimbo Dar es Salaam.',
          fallbackImagePath: '/images/church/hero-preaching.jpg',
        },
        {
          badge: 'Success Bible Institute · Bila Ada · Darasani au Mtandaoni',
          title: 'Jifunze Kwa Ajili',
          highlight: 'Ya Wito Wako',
          subtitle:
            'Cheti na Stashahada ya Theolojia ya Kikristo kuwaandaa wachungaji na watenda kazi Tanzania na Afrika Mashariki.',
          fallbackImagePath: '/images/church/hero-prayer.jpg',
        },
      ],
      mediaBand: {
        eyebrow: 'Tazama na Sikiliza',
        heading: 'Mahubiri & Success Online Radio',
        sermonCardIntro:
          'Ulikosa ibada? Tazama ujumbe wa hivi karibuni kutoka kwa Rev. Dr. Sako Mayrick — na vinjari maktaba nzima ya mahubiri kwa Kiingereza na Kiswahili.',
        radioCardIntro:
          'Success Online Radio — muziki wa injili na Neno la Mungu, saa 24 siku 7 popote ulipo duniani. Bonyeza Sikiliza na uendelee kuvinjari tovuti.',
      },
      nextSteps: {
        eyebrow: 'Hatua Yako Inayofuata',
        heading: 'Jiunge, Omba na Ukue Nasi',
        tiles: [
          {
            title: 'Panga Kutembelea',
            description:
              'Jiunge nasi Jumatano, Ijumaa au Jumapili hii. Jua cha kutarajia na jinsi ya kutufikia Dodoma na Dar es Salaam.',
            ctaLabel: 'Panga Kutembelea',
            href: '/visit?lang=sw',
          },
          {
            title: 'Ombi la Maombi',
            description:
              'Wachungaji wetu na timu ya maombi wanafurahi kusimama nawe katika maombi ya siri.',
            ctaLabel: 'Tuma Ombi',
            href: '/?lang=sw#connect',
          },
          {
            title: 'Chuo cha Biblia (SBI)',
            description:
              'Jifunze huduma kupitia Success Bible Institute. Cheti na Stashahada ya Theolojia — darasani au mtandaoni, bila ada.',
            ctaLabel: 'Tembelea SBI',
            href: '/bible-school?lang=sw',
          },
        ],
      },
      visitPage: {
        heroHeading: 'Panga Kutembelea',
        heroSubtitle:
          'Jiunge nasi kila Jumatano, Ijumaa na Jumapili katika Makao Makuu Nzinje Zuzu, Dodoma au Tawi la Kitunda Machimbo, Dar es Salaam.',
        whatToExpectHeading: 'Cha Kutarajia Unapotembelea',
        whatToExpectBody:
          'Njoo kama ulivyo. Hakuna mtindo maalum wa mavazi wala sharti la kufanana na mtu — kuanzia unapoingia mlangoni, unakaribishwa kama mwanafamilia. Ibada yetu ina ibada ya kuabudu yenye kusisimua (kwa Kiingereza na Kiswahili), mazingira mazuri, na ujumbe wa Biblia unaoweza kutumika katika maisha yako. Watoto wanahudumiwa kwa usalama na upendo katika Ibada ya Watoto.',
        expansionHeading: 'Mpango wa Upanuzi wa Kitaifa — Matawi ya 2027',
        expansionBody:
          'Chini ya mpango wetu wa upanuzi, Success of Christ Church inajiandaa kufungua matawi mapya Mbeya, Arusha na Mwanza kufikia 2027.',
      },
      sermonsPage: {
        heroHeading: 'Mafundisho Yanayojenga Imani',
        heroDescription:
          'Vinjari mahubiri na mafundisho ya Rev. Dr. Sako Mayrick kwa Kiingereza na Kiswahili. Tazama ujumbe wa hivi karibuni, tafuta kwa kichwa au mada, na jiunge na YouTube yetu.',
      },
      ministriesPage: {
        heroHeading: 'Huduma na Timu za Kanisa',
        heroDescription:
          'Kila mshirika ana nafasi ya kukua na kutumika. Gundua huduma zetu Dodoma, Dar es Salaam na mtandaoni.',
      },
      connectSection: {
        eyebrow: 'Kadi ya Mawasiliano & Maombi',
        heading: 'Tungependa Kukusalimia',
        description:
          'Una ombi la maombi, unapanga kututembelea, au unataka kujiunga na huduma? Tutumie ujumbe — wachungaji na timu ya maombi watasimama nawe.',
      },
      givingConfig: {
        heroHeading: 'Utoaji na Ushirika wa Huduma',
        heroSubtitle:
          'Utoaji ni tendo la ibada na imani. Shiriki katika huduma kupitia akaunti yetu rasmi ya benki au tutumie ujumbe kwa mwongozo wa karibu.',
        whyWeGiveHeading: 'Kwa Nini Tunatoa',
        whyWeGiveBody:
          'Utoaji ni tendo la ibada na imani (2 Wakorintho 9:7). Zaka, sadaka na michango yako inasaidia ibada, huduma ya watoto, uinjilisti, upandaji wa makanisa Tanzania, redio ya saa 24/7, na mafunzo ya Biblia bila ada kwa wachungaji wajao.',
        waysToGive: [
          {
            methodKey: 'bank',
            title: 'Uhamisho wa Benki / Kuweka Benki',
            description:
              'Weka moja kwa moja kwenye akaunti ya Success of Christ Ministries — CRDB Bank Limited (Namba 015C784075900, SWIFT: CORUTZTZ).',
          },
          {
            methodKey: 'message',
            title: 'Tutumie Ujumbe (“Nataka Kutoa”)',
            description:
              'Unahitaji mwongozo wa kutoa (ikiwemo simu ya mkononi)? Jaza fomu hapa chini au bonyeza WhatsApp na timu yetu itakuongoza binafsi.',
          },
          {
            methodKey: 'in_person',
            title: 'Ana kwa Ana Kanisani',
            description:
              'Toa wakati wa ibada yoyote ya Jumatano, Ijumaa au Jumapili Nzinje Zuzu Dodoma au Kitunda Machimbo Dar es Salaam.',
          },
        ],
        pastorTrainingHeading: 'Saidia Mafunzo ya Mchungaji (SBI)',
        pastorTrainingBody:
          'Success Bible Institute inaendeshwa kwa imani bila ada kwa msaada wa washirika ili changamoto ya fedha isizuie mafunzo ya Biblia kwa wachungaji na watenda kazi.',
        ownershipNote:
          'Kumbukumbu za michango ni mali ya Success of Christ Church (Success Chapel) na zinahifadhiwa kwa usiri. Hakuna taarifa za kadi ya benki zinazokusanywa kwenye seva za kanisa.',
        phaseTwoNote:
          'Mfumo wa malipo ya moja kwa moja kwa simu na kadi umepangwa katika Awamu ya 2. Kwa mwongozo wa haraka leo, tuma ujumbe au tumia WhatsApp.',
      },
    },
    context: { disableRevalidate: true },
  })
  console.log('[rev3-seed] Updated ChurchSettings global (EN + SW)')

  // 6. BibleInstitute Global (EN + SW — Section 10 SBI Only, ZERO mention of Valley of Life)
  await payload.updateGlobal({
    slug: 'bible-institute',
    locale: 'en',
    data: {
      instituteName: 'Success Bible Institute',
      shortCode: 'SBI',
      heroEyebrow: 'Success Bible Institute · Tuition-Free Biblical Training',
      heroHeading: 'Train for the call — tuition-free, in class or online.',
      introText:
        'Success Bible Institute exists to raise a generation of pastoral leaders and lay ministers in Tanzania and East Africa — deeply rooted in sound doctrine, skilled in handling the Scriptures, and effective in pastoral care and evangelism. Whether you are a new believer or a seasoned leader, our programmes give you a life-long toolkit for ministry: in the classroom at our study centre, or online from wherever you serve.',
      tuitionHeading: 'Tuition Is Free',
      tuitionBody:
        'We believe financial constraint should never be a barrier to receiving biblical training; the institute runs on a faith-based model supported by partners. Students meet only their personal costs: stationery, printing of their own course notes and handouts, and transport to the study centre (for physical students).',
      doctrinalHeading: 'Statement of Faith of the School',
      doctrinalBody:
        'The Institute adheres to a conservative evangelical statement of faith — the Trinity; the deity of Christ; the inspiration and inerrancy of Scripture; salvation by grace through faith; and the return of Jesus Christ — consistent with the church’s statement of faith.',
      programmes: [
        {
          programmeCode: 'CERT',
          title: 'Certificate in Christian Theology',
          duration: '1 Year',
          targetAudience:
            'Foundations of the faith & biblical literacy. Designed for new believers, lay leaders, and church workers.',
          curriculumGroups: [
            {
              groupTitle: 'Core Certificate Courses',
              courses: [
                {
                  code: 'C101',
                  title: 'Orientation to Theological Study & the Biblical Narrative',
                  summary: 'Introduction to sound biblical interpretation and the overarching story of Scripture.',
                },
                {
                  code: 'C102',
                  title: 'Old Testament Survey',
                  summary: 'Comprehensive walkthrough from Genesis to Malachi.',
                },
                {
                  code: 'C103',
                  title: 'New Testament Survey',
                  summary: 'The Gospels, the early church, and the apostolic writings.',
                },
                {
                  code: 'C104',
                  title: 'Fundamentals of Evangelism',
                  summary: 'Biblical evangelism, honest witness, and prayer.',
                },
                {
                  code: 'C105',
                  title: "The Believer's Life",
                  summary: 'Personal devotion, Christian ethics, and godly character.',
                },
              ],
            },
          ],
        },
        {
          programmeCode: 'DIP',
          title: 'Diploma in Christian Theology',
          duration: '2 Years',
          targetAudience:
            'Systematic theology, church history, and pastoral leadership. Designed for aspiring pastors, missionaries, and church leaders.',
          curriculumGroups: [
            {
              groupTitle: 'Year 1 — Theological & Biblical Foundations',
              courses: [
                {
                  code: 'TH111',
                  title: 'Systematic Theology I',
                  summary: 'Bibliology, Theology Proper, Christology, Pneumatology, Angelology, and Anthropology.',
                },
                {
                  code: 'TH112',
                  title: 'Systematic Theology II',
                  summary: 'Hamartiology, Soteriology, Ecclesiology, and Eschatology.',
                },
                {
                  code: 'OT201',
                  title: 'Old Testament Introduction',
                  summary: 'Historical background, structure, and theological themes of the Old Testament.',
                },
                {
                  code: 'NT201',
                  title: 'New Testament Introduction',
                  summary: 'Historical setting, canon, and message of the New Testament writings.',
                },
              ],
            },
            {
              groupTitle: 'Year 2 — Church History & Pastoral Practice',
              courses: [
                {
                  code: 'H301',
                  title: 'Church History',
                  summary: 'From the early church through the Reformation and Great Awakenings to the modern church.',
                },
                {
                  code: 'PM302',
                  title: 'Pastoral Theology',
                  summary: 'Shepherding the congregation, preaching, sacraments, and spiritual leadership.',
                },
                {
                  code: 'PM303',
                  title: 'Church Administration',
                  summary: 'Biblical stewardship, governance, planning, and ministry operations.',
                },
                {
                  code: 'PM304',
                  title: 'Christian Counselling',
                  summary: 'Biblical care for individuals, marriages, and families.',
                },
                {
                  code: 'PM305',
                  title: 'Apologetics & Evangelism',
                  summary: 'Defending the Christian faith with clarity and reaching the nations.',
                },
              ],
            },
          ],
        },
      ],
      assessmentHeading: 'Assessment & Core Texts',
      assessmentBody:
        'Assessment includes written examinations, book reviews, and practical ministry evaluations; Diploma students complete a final thesis or ministry project. Core texts include Hodge’s Systematic Theology, Finney’s Lectures on Systematic Theology, and C.S. Lewis’s Mere Christianity, alongside faculty class notes.',
      modesHeading: 'Two Ways to Study',
      modesIntro:
        'Choose the delivery format that fits your calling and schedule — both cohorts follow the same rigorous biblical curriculum.',
      studyModes: [
        {
          modeKey: 'physical',
          title: 'Physical (In-Class)',
          tag: 'Study Centre',
          description:
            'Attend classes in person at the designated study centre. Residential intensives follow the modular rhythm: lecture day, practicum and assessment, then ministry assignments in your local church.',
        },
        {
          modeKey: 'online',
          title: 'Online Cohort',
          tag: 'Study Anywhere',
          description:
            'Study from anywhere via structured digital courseware: recorded lectures (audio/video shared as unlisted YouTube links), notes and quizzes through Google Classroom, announcements via WhatsApp broadcast, and automated tests via Google Forms — designed for working adults and students with smartphones and modest data budgets.',
        },
      ],
      cohortNote:
        'The student registration form captures each applicant’s preferred mode — Physical or Online — along with device and internet access so the Institute plans both cohorts from day one.',
      applyHeading: 'How to Apply',
      applicationSteps: [
        {
          title: 'Obtain the Registration Form',
          description:
            'Available in English and Kiswahili under the Success Bible Institute letterhead (downloadable below once published, or requested directly from the Registrar).',
        },
        {
          title: 'Complete & Submit Your Application',
          description:
            'Complete Parts A–D (including your preferred Physical or Online study mode) and submit to the Registrar before the intake deadline.',
        },
        {
          title: 'Admissions Interview',
          description: 'Attend a short conversation with the Registrar in person, by phone, or via Zoom.',
        },
        {
          title: 'Letter of Acceptance',
          description:
            'Successful applicants receive an official offer of admission detailing orientation date, semester start, study mode, and timetable.',
        },
        {
          title: 'Begin Classes',
          description: 'Bring your Bible, notebook, and writing materials and step into your season of equipping.',
        },
      ],
      documentsHeading: 'Admissions Forms & Official Documents',
      documentsNote:
        'Official SBI-letterhead registration forms (English & Kiswahili), invitation letters, and intake schedules are published here as each intake opens. Contact the Registrar via WhatsApp or email to request the current intake pack immediately.',
      documents: [
        {
          title: 'Student Registration Form (English)',
          language: 'English',
          description: 'Official Success Bible Institute application form for Certificate and Diploma cohorts.',
        },
        {
          title: 'Fomu ya Usajili wa Mwanafunzi (Kiswahili)',
          language: 'Kiswahili',
          description: 'Fomu rasmi ya kujiunga na Success Bible Institute (Cheti na Stashahada).',
        },
        {
          title: 'Prospective Student & Church Leaders Invitation',
          language: 'English',
          description: 'Overview of upcoming SBI intakes for pastors, elders, and prospective students.',
        },
      ],
      registrarPhone: '+255 758 531 973',
      registrarWhatsappUrl: 'https://wa.me/255758531973',
      registrarEmail: 'info@successchapel.or.tz',
      studyCentreLocation: 'Nzinje Zuzu, Dodoma, Tanzania (Physical Study Centre & Online Worldwide)',
    },
    context: { disableRevalidate: true },
  })

  await payload.updateGlobal({
    slug: 'bible-institute',
    locale: 'sw',
    data: {
      instituteName: 'Success Bible Institute',
      heroEyebrow: 'Success Bible Institute · Mafunzo ya Biblia Bila Ada',
      heroHeading: 'Jifunze kwa ajili ya wito — bila ada, darasani au mtandaoni.',
      introText:
        'Success Bible Institute ipo kwa ajili ya kulea kizazi cha wachungaji na watenda kazi wa kanisa Tanzania na Afrika Mashariki — waliokita mizizi katika mafundisho sahihi, stadi za Maandiko, na huduma ya kichungaji na uinjilisti.',
      tuitionHeading: 'Mafunzo Ni Bila Ada',
      tuitionBody:
        'Tunaamini changamoto ya kifedha haipaswi kuzuia mafunzo ya Biblia; chuo kinaendeshwa kwa mfumo wa imani kwa msaada wa washirika. Wanafunzi hugharamia tu mahitaji yao binafsi: vifaa vya kuandikia, uchapishaji wa notisi zao na usafiri kwenda kituoni.',
      doctrinalHeading: 'Tamko la Imani la Chuo',
      doctrinalBody:
        'Chuo kinasimama katika tamko la imani la kiinjili: Utatu Mtakatifu; Uungu wa Kristo; uvuvio na ukweli wa Maandiko Matakatifu; wokovu kwa neema kupitia imani; na kurudi kwa Yesu Kristo.',
      assessmentHeading: 'Tathmini na Vitabu Vikuu',
      assessmentBody:
        'Tathmini inajumuisha mitihani ya kuandika, mapitio ya vitabu na tathmini za huduma; wanafunzi wa Stashahada hukamilisha mradi wa mwisho.',
      modesHeading: 'Njia Mbili za Kusoma',
      modesIntro: 'Chagua mfumo unaoendana na ratiba yako — darasani kituoni au mtandaoni popote ulipo.',
      applyHeading: 'Jinsi ya Kuomba Kujiunga',
      documentsHeading: 'Fomu za Usajili na Nyaraka Rasmi',
      documentsNote:
        'Fomu rasmi za usajili za SBI (Kiingereza na Kiswahili) huchapishwa hapa kila muhula. Wasiliana na Msajili kupitia WhatsApp au barua pepe kupata fomu mara moja.',
      studyCentreLocation: 'Nzinje Zuzu, Dodoma, Tanzania (Darasani & Mtandaoni Duniani Kote)',
    },
    context: { disableRevalidate: true },
  })
  console.log('[rev3-seed] Updated BibleInstitute global (EN + SW)')

  // 7. RadioSettings Global (EN + SW — §11.2)
  await payload.updateGlobal({
    slug: 'radio-settings',
    locale: 'en',
    data: {
      stationName: 'Success Online Radio',
      onlineRadioBoxUrl: 'https://onlineradiobox.com/tz/success/',
      isLive: true,
      tagline: 'The Word and worship, 24/7 — Success of Christ Ministries',
      description:
        'Success Radio is the gospel internet station of Success of Christ Ministries, streaming worldwide day and night: gospel music, teachings and prayer, in Kiswahili and English. Listen here on this page, on the OnlineRadioBox website, or on the free OnlineRadioBox mobile app — wherever you are in the world.',
      androidAppUrl: 'https://play.google.com/store/apps/details?id=com.finallevel.radiobox',
      iosAppUrl: 'https://apps.apple.com/app/online-radio-box-player/id1101437391',
    },
    context: { disableRevalidate: true },
  })
  await payload.updateGlobal({
    slug: 'radio-settings',
    locale: 'sw',
    data: {
      tagline: 'Neno na ibada, saa 24/7 — Success of Christ Ministries',
      description:
        'Success Radio ni kituo cha redio ya injili mtandaoni cha Success of Christ Ministries, kinachorusha matangazo duniani kote mchana na usiku: muziki wa injili, mafundisho na maombi kwa Kiswahili na Kiingereza. Sikiliza hapa, kwenye OnlineRadioBox, au kupitia programu ya simu ya OnlineRadioBox.',
    },
    context: { disableRevalidate: true },
  })
  console.log('[rev3-seed] Updated RadioSettings global (EN + SW)')

  // 8. Ministries Collection — All 12 Ministry Arms from §7 (EN + SW)
  const ministriesSpec = [
    {
      slug: 'adults-ministry',
      sortOrder: 1,
      en: {
        name: 'Adults & Main Congregation',
        shortSummary:
          'Sunday worship, Wednesday and Friday services, home fellowships, and biblical discipleship — the entry point for every adult member.',
        meetingSchedule: 'Wednesday, Friday & Sunday Services',
      },
      sw: {
        name: 'Watu Wazima & Ushirika Mkuu',
        shortSummary:
          'Ibada ya Jumapili, Jumatano na Ijumaa, ushirika wa nyumbani na uanafunzi wa Kibiblia kwa kila mtu mzima.',
        meetingSchedule: 'Ibada za Jumatano, Ijumaa na Jumapili',
      },
    },
    {
      slug: 'womens-ministry',
      sortOrder: 2,
      en: {
        name: "Women's Ministry",
        shortSummary:
          'Encouraging women in faith, family, and enterprise through fellowship, prayer retreats, and practical support for wives and mothers.',
        meetingSchedule: 'Monthly Fellowship & Prayer Retreats',
      },
      sw: {
        name: 'Huduma ya Wanawake',
        shortSummary:
          'Kuwatia moyo wanawake katika imani, familia na ujasiriamali kupitia ushirika, maombi na malezi.',
        meetingSchedule: 'Ushirika na Maombi ya Kila Mwezi',
      },
    },
    {
      slug: 'mens-ministry',
      sortOrder: 3,
      en: {
        name: "Men's Ministry",
        shortSummary:
          'Raising men of integrity who lead their families in the fear of God through fellowship, mentoring, and service projects.',
        meetingSchedule: 'Monthly Fellowship & Mentoring',
      },
      sw: {
        name: 'Huduma ya Wanaume',
        shortSummary:
          'Kulea wanaume waadilifu wanaoongoza familia zao katika hofu ya Mungu kupitia ushirika na malezi.',
        meetingSchedule: 'Ushirika na Malezi ya Kila Mwezi',
      },
    },
    {
      slug: 'youth-ministry',
      sortOrder: 4,
      en: {
        name: 'Youth Ministry',
        shortSummary:
          'Winning and grounding young people through vibrant worship, Bible study, talent development, and mentoring for career and calling.',
        meetingSchedule: 'Weekly Youth Gatherings',
      },
      sw: {
        name: 'Huduma ya Vijana',
        shortSummary:
          'Kuwavuta na kuwajenga vijana kupitia ibada, mafunzo ya Biblia, vipaji na malezi ya wito na taaluma.',
        meetingSchedule: 'Mikutano ya Vijana Kila Wiki',
      },
    },
    {
      slug: 'childrens-church',
      sortOrder: 5,
      en: {
        name: "Children's Church (Kids)",
        shortSummary:
          'A safe, loving, age-appropriate class during Sunday services where children learn the Bible, sing, and meet Jesus so families can worship with peace of mind.',
        meetingSchedule: 'Every Sunday During Main Service',
      },
      sw: {
        name: 'Kanisa la Watoto',
        shortSummary:
          'Darasa salama na lenye upendo wakati wa ibada ya Jumapili ambapo watoto hujifunza Biblia, huimba na kumjua Yesu.',
        meetingSchedule: 'Kila Jumapili Wakati wa Ibada Kuu',
      },
    },
    {
      slug: 'worship-and-music',
      sortOrder: 6,
      en: {
        name: 'Worship & Music',
        shortSummary:
          'Leading the congregation into God’s presence through praise and worship in English and Kiswahili across choir, instruments, and sanctuary audio.',
        meetingSchedule: 'Weekly Rehearsals & All Services',
      },
      sw: {
        name: 'Kusifu na Kuabudu',
        shortSummary:
          'Kuongoza kusanyiko mbele za Mungu kwa sifa na kuabudu kwa Kiingereza na Kiswahili kupitia kwaya na vyombo.',
        meetingSchedule: 'Mazoezi ya Kila Wiki & Ibada Zote',
      },
    },
    {
      slug: 'intercessory-prayer',
      sortOrder: 7,
      en: {
        name: 'Intercessory & Prayer',
        shortSummary:
          'Standing in the gap for the church, families, and the nation; receives and prays faithfully over every prayer request submitted through the website.',
        meetingSchedule: 'Daily & Weekly Prayer Watches',
      },
      sw: {
        name: 'Waombaji na Maombezi',
        shortSummary:
          'Kusimama katika pengo kwa ajili ya kanisa, familia na taifa; kupokea na kuombea kila ombi la maombi.',
        meetingSchedule: 'Zamu za Maombi za Kila Wiki',
      },
    },
    {
      slug: 'evangelism-and-missions',
      sortOrder: 8,
      en: {
        name: 'Evangelism & Missions',
        shortSummary:
          'Personal evangelism, community outreach, and the planting of new branches across Tanzania (Dar es Salaam, and Mbeya, Arusha, and Mwanza by 2027).',
        meetingSchedule: 'Outreach Campaigns & Missions',
      },
      sw: {
        name: 'Uinjilisti na Umisheni',
        shortSummary:
          'Uinjilisti binafsi, mikutano ya nje na upandaji wa matawi mapya kote Tanzania.',
        meetingSchedule: 'Kampeni za Uinjilisti na Umisheni',
      },
    },
    {
      slug: 'ushering-and-hospitality',
      sortOrder: 9,
      en: {
        name: 'Ushering & Hospitality',
        shortSummary:
          'The first smile a visitor meets — welcoming guests, seating, maintaining order during services, and warm follow-up of first-time visitors.',
        meetingSchedule: 'All Weekly Worship Services',
      },
      sw: {
        name: 'Wahudumu na Ukarimu',
        shortSummary:
          'Tabasamu la kwanza kwa mgeni — kupokea wageni, mpangilio wa ibada na ufuatiliaji wa wageni wapya.',
        meetingSchedule: 'Ibada Zote za Wiki',
      },
    },
    {
      slug: 'media-and-communications',
      sortOrder: 10,
      en: {
        name: 'Media & Communications',
        shortSummary:
          'Operating the YouTube livestream, 24/7 Success Online Radio, photography, sermon archiving, social media, and church website.',
        meetingSchedule: 'All Services & Digital Broadcasts',
      },
      sw: {
        name: 'Habari na Mawasiliano (Media)',
        shortSummary:
          'Kuendesha matangazo ya YouTube, Success Online Radio 24/7, picha, kumbukumbu za mahubiri na tovuti.',
        meetingSchedule: 'Ibada Zote & Matangazo ya Kidijitali',
      },
    },
    {
      slug: 'bible-school-leadership',
      sortOrder: 11,
      customHref: '/bible-school',
      en: {
        name: 'Bible School & Leadership Development',
        shortSummary:
          'Success Bible Institute (SBI) — tuition-free Certificate and Diploma in Christian Theology training pastors and lay ministers in class or online.',
        meetingSchedule: 'Modular Intakes (In-Class & Online)',
      },
      sw: {
        name: 'Chuo cha Biblia & Uongozi (SBI)',
        shortSummary:
          'Success Bible Institute — mafunzo ya Cheti na Stashahada ya Theolojia bila ada kwa wachungaji na watenda kazi.',
        meetingSchedule: 'Mihula ya Masomo (Darasani & Mtandaoni)',
      },
    },
    {
      slug: 'chaplaincy-and-care',
      sortOrder: 12,
      en: {
        name: 'Chaplaincy & Pastoral Care',
        shortSummary:
          'Compassionate visitation of the sick, family counselling, weddings, and pastoral care during life’s milestones and difficult seasons.',
        meetingSchedule: 'Ongoing Pastoral Visitation',
      },
      sw: {
        name: 'Huduma ya Kichungaji na Faraja',
        shortSummary:
          'Kutembelea wagonjwa, ushauri wa familia, ndoa na huduma ya faraja katika jamii.',
        meetingSchedule: 'Huduma Endelevu ya Kichungaji',
      },
    },
  ]

  for (const m of ministriesSpec) {
    const existing = await payload.find({
      collection: 'ministries',
      where: { slug: { equals: m.slug } },
      limit: 1,
    })
    let id: number | string
    if (existing.docs.length > 0) {
      id = existing.docs[0].id
      await payload.update({
        collection: 'ministries',
        id,
        locale: 'en',
        data: {
          name: m.en.name,
          shortSummary: m.en.shortSummary,
          meetingSchedule: m.en.meetingSchedule,
          sortOrder: m.sortOrder,
          isOperational: true,
          customHref: m.customHref || '',
        },
      })
    } else {
      const created = await payload.create({
        collection: 'ministries',
        locale: 'en',
        data: {
          slug: m.slug,
          name: m.en.name,
          shortSummary: m.en.shortSummary,
          meetingSchedule: m.en.meetingSchedule,
          sortOrder: m.sortOrder,
          isOperational: true,
          customHref: m.customHref || '',
        },
      })
      id = created.id
    }
    await payload.update({
      collection: 'ministries',
      id,
      locale: 'sw',
      data: {
        name: m.sw.name,
        shortSummary: m.sw.shortSummary,
        meetingSchedule: m.sw.meetingSchedule,
      },
    })
  }
  console.log('[rev3-seed] Upserted all 12 Ministries (EN + SW)')

  // 9. Sermons Collection — Sync REAL YouTube Uploads from UCBPJ7RSGNF3pYoPXw09CcRw
  type SeedSermon = {
    videoId: string
    title: string
    published: string
    scripture: string
    language: 'en' | 'sw'
    topics: ('faith' | 'prayer' | 'family' | 'healing' | 'stewardship' | 'worship' | 'leadership')[]
  }
  let realSermons: SeedSermon[] = FALLBACK_REAL_SERMONS
  try {
    const rssRes = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`,
      { signal: AbortSignal.timeout(8000) },
    )
    if (rssRes.ok) {
      const xml = await rssRes.text()
      const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].slice(0, 15)
      if (entries.length > 0) {
        realSermons = entries
          .map((match) => {
            const block = match[1]
            const videoId = block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1]?.trim() || ''
            const rawTitle = block.match(/<title>([\s\S]*?)<\/title>/)?.[1] || ''
            const published = block.match(/<published>([^<]+)<\/published>/)?.[1]?.trim() || ''
            const rawDesc =
              block.match(/<media:description>([\s\S]*?)<\/media:description>/)?.[1] || ''
            const title = decodeXml(rawTitle)
            const desc = decodeXml(rawDesc).replace(/\s*\n+\s*/g, ' · ').slice(0, 220)
            const isEnglish =
              /^(the |mysteries|prosperity|manifestation|all things)/i.test(title) ||
              /\b(luke|john|matthew|deuteronomy|proverbs|psalm|genesis)\b/i.test(desc)
            return {
              videoId,
              title,
              published: published || new Date().toISOString(),
              scripture: desc,
              language: (isEnglish ? 'en' : 'sw') as 'en' | 'sw',
              topics: ['faith'] as ('faith' | 'prayer' | 'family' | 'healing' | 'stewardship' | 'worship' | 'leadership')[],
            }
          })
          .filter((s) => /^[a-zA-Z0-9_-]{11}$/.test(s.videoId))
        console.log(`[rev3-seed] Fetched ${realSermons.length} live sermons from YouTube RSS`)
      }
    }
  } catch {
    console.log('[rev3-seed] Using captured real YouTube RSS fallback list (15 sermons)')
  }

  const realVideoIds = new Set(realSermons.map((s) => s.videoId))
  const existingSermons = await payload.find({ collection: 'sermons', limit: 100 })
  for (const s of existingSermons.docs) {
    if (!realVideoIds.has(s.youtubeVideoId)) {
      await payload.delete({ collection: 'sermons', id: s.id })
    }
  }

  for (let i = 0; i < realSermons.length; i++) {
    const s = realSermons[i]
    const existing = await payload.find({
      collection: 'sermons',
      where: { youtubeVideoId: { equals: s.videoId } },
      limit: 1,
    })
    if (existing.docs.length === 0) {
      await payload.create({
        collection: 'sermons',
        locale: 'en',
        data: {
          title: s.title,
          slug: `${slugify(s.title) || 'sermon'}-${s.videoId.slice(0, 6).toLowerCase()}`,
          youtubeVideoId: s.videoId,
          speaker: 'Rev. Dr. Sako Mayrick',
          preachedDate: s.published,
          scriptureReference: s.scripture || undefined,
          language: s.language,
          topics: s.topics,
          featured: i < 3,
          summary: `Message by Rev. Dr. Sako Mayrick — Success of Christ Church (Success Chapel).${s.scripture ? ` Key Scriptures: ${s.scripture}.` : ''}`,
        },
      })
    }
  }
  console.log(`[rev3-seed] Synced ${realSermons.length} real sermons from @rev.dr.sakomayrick4464`)

  console.log('[rev3-seed] Complete! Revision 3 Client Content Package is live in PostgreSQL.')
  process.exit(0)
}

seedRev3().catch((err) => {
  console.error('[rev3-seed] Failed:', err)
  process.exit(1)
})
