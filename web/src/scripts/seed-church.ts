import 'dotenv/config'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { getPayload } from 'payload'
import configPromise from '../payload.config'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const IMAGE_DIR = path.resolve(__dirname, '../../public/images/church')

async function uploadImageIfPresent(
  payload: Awaited<ReturnType<typeof getPayload>>,
  filename: string,
  alt: string,
): Promise<number | string | null> {
  const existing = await payload.find({
    collection: 'media',
    where: { alt: { equals: alt } },
    limit: 1,
  })
  if (existing.docs.length > 0) {
    return existing.docs[0].id
  }

  const filePath = path.join(IMAGE_DIR, filename)
  if (!fs.existsSync(filePath)) {
    console.warn(`[seed] Image not found, skipping upload: ${filePath}`)
    return null
  }

  const data = fs.readFileSync(filePath)
  const ext = path.extname(filename).toLowerCase()
  const mimetype = ext === '.png' ? 'image/png' : 'image/jpeg'

  const doc = await payload.create({
    collection: 'media',
    data: { alt },
    file: {
      data,
      mimetype,
      name: filename,
      size: data.byteLength,
    },
  })
  console.log(`[seed] Uploaded media: ${filename} (id=${doc.id})`)
  return doc.id
}

async function seed() {
  const payload = await getPayload({ config: configPromise })
  console.log('[seed] Starting Success Chapel demo data seed...')

  // 1. Seed initial Admin & Editor users
  const adminEmail = 'admin@successchapel.or.tz'
  const existingAdmin = await payload.find({
    collection: 'users',
    where: { email: { equals: adminEmail } },
    limit: 1,
  })

  if (existingAdmin.docs.length === 0) {
    await payload.create({
      collection: 'users',
      data: {
        name: 'Rev. Dr. Sako Mayrick (Admin)',
        email: adminEmail,
        password: process.env.SEED_ADMIN_PASSWORD || 'SuccessChapel@2026',
        role: 'admin',
        phone: '+255 754 000 100',
      },
    })
    console.log(`[seed] Created Admin user: ${adminEmail}`)
  } else {
    console.log(`[seed] Admin user already exists: ${adminEmail}`)
  }

  const editorEmail = 'media@successchapel.or.tz'
  const existingEditor = await payload.find({
    collection: 'users',
    where: { email: { equals: editorEmail } },
    limit: 1,
  })

  if (existingEditor.docs.length === 0) {
    await payload.create({
      collection: 'users',
      data: {
        name: 'Church Media Editor',
        email: editorEmail,
        password: process.env.SEED_EDITOR_PASSWORD || 'EditorChapel@2026',
        role: 'editor',
        phone: '+255 754 000 101',
      },
    })
    console.log(`[seed] Created Editor user: ${editorEmail}`)
  }

  const authorEmail = 'author@successchapel.or.tz'
  const existingAuthor = await payload.find({
    collection: 'users',
    where: { email: { equals: authorEmail } },
    limit: 1,
  })

  if (existingAuthor.docs.length === 0) {
    await payload.create({
      collection: 'users',
      data: {
        name: 'Ministry Content Author',
        email: authorEmail,
        password: process.env.SEED_AUTHOR_PASSWORD || 'AuthorChapel@2026',
        role: 'author',
        phone: '+255 754 000 102',
      },
    })
    console.log(`[seed] Created Author user: ${authorEmail}`)
  }

  // 2. Upload realistic Tanzanian photography into Media collection
  const heroImg = await uploadImageIfPresent(
    payload,
    'hero-worship.jpg',
    'Success Chapel Dodoma Worship Service',
  )
  const pastorImg = await uploadImageIfPresent(
    payload,
    'pastor-welcome.jpg',
    'Senior Pastor Welcome Portrait - Success Chapel',
  )
  const campusImg = await uploadImageIfPresent(
    payload,
    'campus-dodoma.jpg',
    'Success Chapel Headquarters Nzinje Zuzu Dodoma',
  )
  const youthImg = await uploadImageIfPresent(
    payload,
    'ministry-youth.jpg',
    'Success Chapel Youth Fellowship Tanzania',
  )
  const childrenImg = await uploadImageIfPresent(
    payload,
    'ministry-children.jpg',
    'Success Chapel Children Church Sunday School',
  )
  const fellowshipImg = await uploadImageIfPresent(
    payload,
    'ministry-fellowship.jpg',
    'Success Chapel Adult Bible Fellowship Dodoma',
  )
  const outreachImg = await uploadImageIfPresent(
    payload,
    'event-outreach.jpg',
    'Success Chapel Community Outreach Dodoma',
  )

  // 3. Seed ChurchSettings Global (EN + SW)
  await payload.updateGlobal({
    slug: 'church-settings',
    locale: 'en',
    data: {
      churchName: 'Success of Christ Church (Success Chapel)',
      tagline:
        '"All things are possible by faith" — Luke 9:23. Raising a family of inclusive believers empowered to know Jesus in person and prosper spiritually, financially, and in health.',
      pastorWelcome: {
        pastorName: 'Rev. Dr. Sako Mayrick',
        greetingHeading: 'A Warm Welcome from Rev. Dr. Sako Mayrick',
        welcomeVideoUrl: '',
        ...(pastorImg ? { pastorPhoto: pastorImg as number } : {}),
      },
      livestream: {
        youtubeChannelUrl: 'https://www.youtube.com/@rev.dr.sakomayrick4464',
        youtubeChannelId: '',
        isLiveNow: false,
        liveStreamUrl: 'https://www.youtube.com/@rev.dr.sakomayrick4464/live',
      },
      bankTransferDetails: {
        bankName: 'CRDB Bank Tanzania (Demo)',
        accountName: 'Success of Christ Church',
        accountNumber: '0150-XXXX-XXXX-00',
        swiftCode: 'CORUTZTZ',
        branchName: 'Dodoma Main Branch',
      },
      socialLinks: {
        facebook: 'https://facebook.com/pastorsako',
        instagram: 'https://instagram.com/pastorsako',
        youtube: 'https://www.youtube.com/@rev.dr.sakomayrick4464',
        whatsapp: 'https://wa.me/255754000100',
        tiktok: 'https://tiktok.com/@successchapel',
      },
      primaryContact: {
        phone: '+255 754 000 100',
        whatsappNumber: '+255 754 000 100',
        email: 'office@successchapel.or.tz',
        address: 'Success Chapel, Nzinje Zuzu, Dodoma, Tanzania',
      },
    },
  })

  await payload.updateGlobal({
    slug: 'church-settings',
    locale: 'sw',
    data: {
      tagline:
        '"Yote yanawezekana kwake aaminiye" — Luka 9:23. Tunalea familia ya waamini wanaomjua Yesu binafsi na kufanikiwa kiroho, kifedha na kiafya.',
      pastorWelcome: {
        pastorName: 'Rev. Dr. Sako Mayrick',
        greetingHeading: 'Karibu Nyumbani — Ujumbe wa Rev. Dr. Sako Mayrick',
      },
    },
  })
  console.log('[seed] Updated ChurchSettings (EN + SW)')

  // 4. Seed RadioSettings Global (EN + SW)
  await payload.updateGlobal({
    slug: 'radio-settings',
    locale: 'en',
    data: {
      stationName: 'Success Online Radio',
      streamUrl: '',
      onlineRadioBoxUrl: 'https://onlineradiobox.com/tz/success/',
      isLive: true,
      tagline: '24/7 Gospel Radio of Success of Christ Ministries — Streaming Worldwide from Dodoma',
      programSchedule: [
        {
          day: 'Mon - Fri',
          timeRange: '06:00 AM - 08:00 AM EAT',
          programName: 'Morning Glory & Prayer',
          host: 'Success Chapel Prayer Team',
        },
        {
          day: 'Mon - Sat',
          timeRange: '12:00 PM - 02:00 PM EAT',
          programName: 'Word of Faith Midday Teaching',
          host: 'Rev. Dr. Sako Mayrick',
        },
        {
          day: 'Sunday',
          timeRange: '08:30 AM - 12:00 PM EAT',
          programName: 'Sunday Live Worship Broadcast',
          host: 'Dodoma HQ Sanctuary',
        },
      ],
    },
  })
  console.log('[seed] Updated RadioSettings')

  // 5. Seed ChurchBranches (Dodoma HQ, Dar es Salaam, 2027 Expansion)
  const branchesSeed = [
    {
      slug: 'dodoma-hq',
      status: 'headquarters' as const,
      city: 'Dodoma',
      en: {
        name: 'Dodoma Headquarters (Nzinje Zuzu)',
        address: 'Nzinje Zuzu, Dodoma, Tanzania',
      },
      sw: {
        name: 'Makao Makuu Dodoma (Nzinje Zuzu)',
        address: 'Nzinje Zuzu, Dodoma, Tanzania',
      },
      campusPastor: 'Rev. Dr. Sako Mayrick',
      phone: '+255 754 000 100',
      serviceTimes: [
        { day: 'sunday' as const, time: '08:30 AM - 12:00 PM', label: 'Sunday Celebration Service' },
        { day: 'wednesday' as const, time: '05:00 PM - 07:00 PM', label: 'Midweek Word & Prayer' },
        { day: 'friday' as const, time: '05:00 PM - 07:30 PM', label: 'Friday Worship & Breakthrough' },
      ],
      heroImage: campusImg,
    },
    {
      slug: 'dar-es-salaam',
      status: 'active' as const,
      city: 'Dar es Salaam',
      en: {
        name: 'Dar es Salaam Branch',
        address: 'Dar es Salaam, Tanzania (Active Weekly Services)',
      },
      sw: {
        name: 'Tawi la Dar es Salaam',
        address: 'Dar es Salaam, Tanzania (Ibada za Kila Wiki)',
      },
      campusPastor: 'Success Chapel Pastoral Team',
      phone: '+255 754 000 102',
      serviceTimes: [
        { day: 'sunday' as const, time: '09:00 AM - 12:00 PM', label: 'Sunday Worship Service' },
        { day: 'wednesday' as const, time: '05:30 PM - 07:00 PM', label: 'Midweek Fellowship' },
      ],
      heroImage: heroImg,
    },
    {
      slug: 'expansion-2027',
      status: 'planned' as const,
      city: 'Mbeya · Arusha · Mwanza',
      en: {
        name: '2027 Expansion Campuses',
        address: 'Planned branches in Mbeya, Arusha, and Mwanza by 2027',
      },
      sw: {
        name: 'Matawi Mapya ya 2027',
        address: 'Matawi yanayotarajiwa Mbeya, Arusha na Mwanza kufikia 2027',
      },
      serviceTimes: [],
      heroImage: fellowshipImg,
    },
  ]

  let dodomaBranchId: number | string | null = null
  for (const b of branchesSeed) {
    const found = await payload.find({
      collection: 'church-branches',
      where: { slug: { equals: b.slug } },
      limit: 1,
    })
    let id = found.docs[0]?.id
    if (!id) {
      const created = await payload.create({
        collection: 'church-branches',
        locale: 'en',
        data: {
          slug: b.slug,
          status: b.status,
          city: b.city,
          name: b.en.name,
          address: b.en.address,
          campusPastor: b.campusPastor,
          phone: b.phone,
          serviceTimes: b.serviceTimes,
          ...(b.heroImage ? { heroImage: b.heroImage as number } : {}),
        },
      })
      id = created.id
      await payload.update({
        collection: 'church-branches',
        id,
        locale: 'sw',
        data: {
          name: b.sw.name,
          address: b.sw.address,
        },
      })
      console.log(`[seed] Created branch: ${b.slug}`)
    }
    if (b.slug === 'dodoma-hq') dodomaBranchId = id
  }

  // 6. Seed Ministries (Adults, Youth, Children, Women, Men)
  const ministriesSeed = [
    {
      slug: 'adults',
      sortOrder: 1,
      en: {
        name: 'Adults Ministry',
        shortSummary:
          'Biblical discipleship, home fellowships, and purposeful community across Dodoma and Dar es Salaam.',
      },
      sw: {
        name: 'Huduma ya Watu Wazima',
        shortSummary: 'Uanafunzi wa Kibiblia, ushirika wa nyumbani na jamii yenye kusudi.',
      },
      coverImage: fellowshipImg,
    },
    {
      slug: 'youth',
      sortOrder: 2,
      en: {
        name: 'Youth Ministry',
        shortSummary:
          'Empowering Tanzanian young adults and university students to lead with bold faith and excellence.',
      },
      sw: {
        name: 'Huduma ya Vijana',
        shortSummary: 'Kuwajenga vijana kuongoza kwa imani, ubunifu na ubora.',
      },
      coverImage: youthImg,
    },
    {
      slug: 'children',
      sortOrder: 3,
      en: {
        name: "Children's Church",
        shortSummary:
          'A joyful, safe Sunday School where children grow in the love and knowledge of Jesus.',
      },
      sw: {
        name: 'Kanisa la Watoto',
        shortSummary: 'Shule ya Jumapili yenye furaha na usalama kwa watoto kumjua Yesu.',
      },
      coverImage: childrenImg,
    },
    {
      slug: 'women',
      sortOrder: 4,
      en: {
        name: 'Women of Faith',
        shortSummary:
          'Prayer, mentorship, and sisterhood equipping women to thrive in family and leadership.',
      },
      sw: {
        name: 'Huduma ya Wanawake',
        shortSummary: 'Maombi, malezi na umoja wa wanawake katika familia na uongozi.',
      },
      coverImage: heroImg,
    },
    {
      slug: 'men',
      sortOrder: 5,
      en: {
        name: 'Men of Purpose',
        shortSummary: 'Building godly husbands, fathers, and marketplace leaders anchored in Christ.',
      },
      sw: {
        name: 'Huduma ya Wanaume',
        shortSummary: 'Kujenga waume, baba na viongozi wanaomcha Mungu.',
      },
      coverImage: campusImg,
    },
  ]

  for (const m of ministriesSeed) {
    const found = await payload.find({
      collection: 'ministries',
      where: { slug: { equals: m.slug } },
      limit: 1,
    })
    if (found.docs.length === 0) {
      const created = await payload.create({
        collection: 'ministries',
        locale: 'en',
        data: {
          slug: m.slug,
          sortOrder: m.sortOrder,
          name: m.en.name,
          shortSummary: m.en.shortSummary,
          ...(m.coverImage ? { coverImage: m.coverImage as number } : {}),
        },
      })
      await payload.update({
        collection: 'ministries',
        id: created.id,
        locale: 'sw',
        data: {
          name: m.sw.name,
          shortSummary: m.sw.shortSummary,
        },
      })
      console.log(`[seed] Created ministry: ${m.slug}`)
    }
  }

  // 7. Seed Sermons
  const sermonsSeed = [
    {
      slug: 'all-things-are-possible-by-faith',
      youtubeVideoId: 'dQw4w9WgXcQ', // Replace with live video ID from @rev.dr.sakomayrick4464 in CMS
      preachedDate: new Date(Date.now() - 3 * 86400_000).toISOString(),
      scriptureReference: 'Luke 9:23 · Mark 9:23',
      topics: ['faith' as const, 'prayer' as const],
      featured: true,
      en: {
        title: 'All Things Are Possible by Faith',
        summary:
          'A foundational teaching by Rev. Dr. Sako Mayrick on stepping out in bold faith for spiritual, financial, and physical breakthrough.',
      },
      sw: {
        title: 'Yote Yanawezekana kwa Imani',
        summary:
          'Fundisho la msingi la Rev. Dr. Sako Mayrick kuhusu kutembea katika imani thabiti kwa mafanikio ya kiroho, kifedha na kiafya.',
      },
    },
    {
      slug: 'building-a-godly-family',
      youtubeVideoId: 'M7lc1UVf-VE',
      preachedDate: new Date(Date.now() - 10 * 86400_000).toISOString(),
      scriptureReference: 'Joshua 24:15',
      topics: ['family' as const, 'leadership' as const],
      featured: false,
      en: {
        title: 'Building a Christ-Centered Family',
        summary: 'Practical biblical principles for strong marriages, parenting, and peace at home.',
      },
      sw: {
        title: 'Kujenga Familia Inayomcha Kristo',
        summary: 'Misingi ya Kibiblia kwa ndoa imara, malezi bora na amani nyumbani.',
      },
    },
  ]

  for (const s of sermonsSeed) {
    const found = await payload.find({
      collection: 'sermons',
      where: { slug: { equals: s.slug } },
      limit: 1,
    })
    if (found.docs.length === 0) {
      const created = await payload.create({
        collection: 'sermons',
        locale: 'en',
        data: {
          slug: s.slug,
          youtubeVideoId: s.youtubeVideoId,
          speaker: 'Rev. Dr. Sako Mayrick',
          preachedDate: s.preachedDate,
          scriptureReference: s.scriptureReference,
          topics: s.topics,
          language: 'bilingual',
          featured: s.featured,
          title: s.en.title,
          summary: s.en.summary,
        },
      })
      await payload.update({
        collection: 'sermons',
        id: created.id,
        locale: 'sw',
        data: {
          title: s.sw.title,
          summary: s.sw.summary,
        },
      })
      console.log(`[seed] Created sermon: ${s.slug}`)
    }
  }

  // 8. Seed Upcoming Events
  const now = Date.now()
  const eventsSeed = [
    {
      slug: 'sunday-celebration-dodoma',
      startDate: new Date(now + 4 * 86400_000).toISOString(),
      isFeatured: true,
      en: {
        title: 'Sunday Celebration & Anointing Service',
        locationText: 'Success Chapel HQ, Nzinje Zuzu, Dodoma',
      },
      sw: {
        title: 'Ibada Kuu ya Jumapili na Upako',
        locationText: 'Makao Makuu Success Chapel, Nzinje Zuzu, Dodoma',
      },
      coverImage: heroImg,
    },
    {
      slug: 'midweek-faith-clinic',
      startDate: new Date(now + 7 * 86400_000).toISOString(),
      isFeatured: true,
      en: {
        title: 'Wednesday Word & Prayer Clinic',
        locationText: 'Dodoma HQ & Dar es Salaam Branch',
      },
      sw: {
        title: 'Ibada ya Jumatano — Neno na Maombi',
        locationText: 'Makao Makuu Dodoma & Tawi la Dar es Salaam',
      },
      coverImage: fellowshipImg,
    },
    {
      slug: 'youth-worship-summit',
      startDate: new Date(now + 14 * 86400_000).toISOString(),
      isFeatured: true,
      en: {
        title: 'Dodoma Youth Worship & Leadership Summit',
        locationText: 'Success Chapel Main Hall, Nzinje Zuzu',
      },
      sw: {
        title: 'Kongamano la Vijana la Sifa na Uongozi',
        locationText: 'Ukumbi Mkuu Success Chapel, Nzinje Zuzu',
      },
      coverImage: youthImg,
    },
    {
      slug: 'community-outreach-dodoma',
      startDate: new Date(now + 21 * 86400_000).toISOString(),
      isFeatured: true,
      en: {
        title: 'Nzinje Zuzu Community Outreach & Shared Meal',
        locationText: 'Success Chapel Grounds, Nzinje Zuzu, Dodoma',
      },
      sw: {
        title: 'Huduma ya Jamii na Chakula cha Pamoja — Nzinje Zuzu',
        locationText: 'Viwanja vya Success Chapel, Nzinje Zuzu, Dodoma',
      },
      coverImage: outreachImg,
    },
  ]

  for (const ev of eventsSeed) {
    const found = await payload.find({
      collection: 'events',
      where: { slug: { equals: ev.slug } },
      limit: 1,
    })
    if (found.docs.length === 0) {
      const created = await payload.create({
        collection: 'events',
        locale: 'en',
        data: {
          slug: ev.slug,
          startDate: ev.startDate,
          isFeatured: ev.isFeatured,
          title: ev.en.title,
          locationText: ev.en.locationText,
          ...(dodomaBranchId ? { branch: dodomaBranchId as number } : {}),
          ...(ev.coverImage ? { coverImage: ev.coverImage as number } : {}),
        },
      })
      await payload.update({
        collection: 'events',
        id: created.id,
        locale: 'sw',
        data: {
          title: ev.sw.title,
          locationText: ev.sw.locationText,
        },
      })
      console.log(`[seed] Created event: ${ev.slug}`)
    }
  }

  console.log('[seed] Success Chapel demo seed completed successfully!')
  process.exit(0)
}

seed().catch((err) => {
  console.error('[seed] Failed:', err)
  process.exit(1)
})
