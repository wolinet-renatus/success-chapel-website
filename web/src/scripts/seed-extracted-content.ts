import 'dotenv/config'
import { getPayload } from 'payload'
import configPromise from '../payload.config'

/**
 * Seeds all clean, spam-filtered content extracted from https://successchapel.or.tz/
 * into Payload CMS Globals (Header, Footer, ChurchSettings) & Collections (ChurchBranches, Events).
 * Zero hardcoded content — everything is editable in /admin.
 */
async function seedExtracted() {
  const payload = await getPayload({ config: configPromise })
  console.log('[extract-seed] Seeding extracted successchapel.or.tz content into PostgreSQL...')

  // 1. Header Global Navigation (EN + SW — extracted from successchapel.or.tz + Radio per ToR)
  const headerNavEn = [
    { link: { type: 'custom' as const, url: '/', label: 'Home' } },
    { link: { type: 'custom' as const, url: '/about', label: 'About Us' } },
    { link: { type: 'custom' as const, url: '/sermons', label: 'Sermons' } },
    { link: { type: 'custom' as const, url: '/events', label: 'Events' } },
    { link: { type: 'custom' as const, url: '/radio', label: 'Radio' } },
    { link: { type: 'custom' as const, url: '/community', label: 'Community' } },
    { link: { type: 'custom' as const, url: '/give', label: 'Give' } },
    { link: { type: 'custom' as const, url: '/#connect', label: 'Contact' } },
  ]
  const headerNavSw = [
    { link: { type: 'custom' as const, url: '/?lang=sw', label: 'Nyumbani' } },
    { link: { type: 'custom' as const, url: '/about?lang=sw', label: 'Kuhusu Sisi' } },
    { link: { type: 'custom' as const, url: '/sermons?lang=sw', label: 'Mahubiri' } },
    { link: { type: 'custom' as const, url: '/events?lang=sw', label: 'Matukio' } },
    { link: { type: 'custom' as const, url: '/radio?lang=sw', label: 'Redio' } },
    { link: { type: 'custom' as const, url: '/community?lang=sw', label: 'Jamii' } },
    { link: { type: 'custom' as const, url: '/give?lang=sw', label: 'Toa Sadaka' } },
    { link: { type: 'custom' as const, url: '/?lang=sw#connect', label: 'Wasiliana' } },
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
  console.log('[extract-seed] Updated Header global (EN + SW)')

  // 2. Footer Global Navigation (EN + SW)
  const footerNavEn = [
    { link: { type: 'custom' as const, url: '/#visit', label: 'Plan Your Visit' } },
    { link: { type: 'custom' as const, url: '/about', label: 'About Us & Statement of Faith' } },
    { link: { type: 'custom' as const, url: '/sermons', label: 'Sermon Archive' } },
    { link: { type: 'custom' as const, url: '/events', label: 'Events Calendar' } },
    { link: { type: 'custom' as const, url: '/radio', label: 'Success Online Radio' } },
    { link: { type: 'custom' as const, url: '/community', label: 'Community, Prayer & Care' } },
    { link: { type: 'custom' as const, url: '/give', label: 'Online Giving & Projects' } },
    { link: { type: 'custom' as const, url: '/#connect', label: 'Contact & Prayer Requests' } },
  ]
  const footerNavSw = [
    { link: { type: 'custom' as const, url: '/?lang=sw#visit', label: 'Panga Kutembelea' } },
    { link: { type: 'custom' as const, url: '/about?lang=sw', label: 'Kuhusu Sisi & Tamko la Imani' } },
    { link: { type: 'custom' as const, url: '/sermons?lang=sw', label: 'Maktaba ya Mahubiri' } },
    { link: { type: 'custom' as const, url: '/events?lang=sw', label: 'Kalenda ya Matukio' } },
    { link: { type: 'custom' as const, url: '/radio?lang=sw', label: 'Success Online Radio' } },
    { link: { type: 'custom' as const, url: '/community?lang=sw', label: 'Jamii, Maombi na Huduma' } },
    { link: { type: 'custom' as const, url: '/give?lang=sw', label: 'Utoaji na Miradi' } },
    { link: { type: 'custom' as const, url: '/?lang=sw#connect', label: 'Wasiliana & Maombi' } },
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
  console.log('[extract-seed] Updated Footer global (EN + SW)')

  // 3. ChurchSettings Global — ALL authentic content rescued from successchapel.or.tz
  await payload.updateGlobal({
    slug: 'church-settings',
    locale: 'en',
    data: {
      churchName: 'Success of Christ Church (Success Chapel)',
      registrationInfo:
        'Registered under CAP. 337 of the Laws of Tanzania (Reg. No. 22292) · Member of CPCT',
      tagline: '"All things are possible by faith" — Luke 9:23',
      aboutStory:
        'Our Church started as a home fellowship and moved to its city headquarters in Dodoma (Nzinje Zuzu). Our church (SCC) is registered under CAP. 337 of the Laws of Tanzania by the Ministry of Home Affairs with registration number 22292 and is a member institution of the Council of Pentecostal Churches of Tanzania (CPCT). The governance of the church is comprised of the Registered Board of Trustees of Success of Christ Ministries and the local Church Board that oversees church finances and administration.',
      visionText:
        'The vision of the church is to raise a family of inclusive believers who are empowered to know Jesus in person and prosper spiritually, financially, and in health to the glory of God (3 John 1:2).',
      missionText:
        'To raise members of the body of Christ with abilities and capabilities to hear the voice of God for sustainable success in every area of life — helping people experience Christ rather than man-made religion, so they grow strong in Christ and take the Christ experience to the world.',
      communityOverview:
        'Christ never guaranteed us a smooth ride to heaven; there may be tough times of pain or crisis, yet you do not have to walk it alone. Our pastoral staff and volunteers are here to support you with both prayer support and face-to-face ministry, building self-governing churches and loving communities across Tanzania and the nations.',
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
          heading: '1. The Word of God',
          body: 'The Scriptures of the Old and New Testaments are the inspired Word of God (2 Timothy 3:16), presenting to us the complete revelation of His will for the salvation of men and constituting the Divine and only rule of Christian faith and practice (2 Peter 1:21).',
        },
        {
          heading: '2. The Triune God',
          body: 'We believe that there is ONE living and Triune God, eternally existing in three persons: the Father, the Son, and the Holy Spirit; equal in power and in glory; and that this Triune God created, upholds, and governs all.',
        },
        {
          heading: '3. Man, His Fall, Redemption and Salvation',
          body: 'Man is created in the likeness and image of God, but through transgression sin entered the world (Romans 5:12). Jesus Christ gave His life and shed His blood to redeem and restore man to God (1 John 3:8). Salvation is the gift of God by grace through faith in Jesus Christ (Ephesians 2:8).',
        },
        {
          heading: '4. The Church & The Great Commission',
          body: 'It is the responsibility of every church member to share the Good News with those whom God brings into contact, establishing loving, Spirit-empowered churches and bringing the Christ experience to every nation, tribe, and tongue (Revelation 5:9).',
        },
      ],
      legalStatusSummary:
        'Success of Christ Church (Success Chapel) is established and registered as a religious, voluntary, non-political, and charitable non-profit organization under CAP. 337 of the Laws of Tanzania (Registration No. 22292), in perpetual existence and affiliated with the Council of Pentecostal Churches of Tanzania (CPCT).',
      ministryObjectives: [
        { objective: 'Promote mutual understanding, love, peace, and unity among men and women.' },
        {
          objective:
            'Conduct seminars and conferences on personal development, kingdom mindset, family life, and youth empowerment.',
        },
        { objective: 'Establish and manage Vocational and Bible Schools in Tanzania.' },
        {
          objective:
            'Preach the Gospel across the nation via crusades, indoor prayer sessions, and autonomous places of worship.',
        },
        {
          objective:
            'Embark on evangelical missions and outreach programs worldwide to win souls for Jesus Christ.',
        },
        {
          objective:
            'Minister the Word of God in hospitals, prisons, schools, colleges, and institutions of higher learning as permitted by law.',
        },
        {
          objective:
            'Visit and care for orphans and widows in their affliction — providing food, clothing, and shelter (Matthew 25:43; James 1:27; Psalm 146:9).',
        },
      ],
      givingProjects: [
        {
          title: '100 Million to Jesus 2030 (Outreach)',
          description:
            'Partnering with local village authorities across Tanzania and DRC to establish autonomous places of worship with local clergy, reaching 100 million people from underserved communities spiritually, emotionally, and physically.',
        },
        {
          title: 'City of God Project 2026 & Prayer House',
          description:
            "Developing the Ministry's 5-acre plot 12 km off Dodoma Capital City — featuring prayer rooms, a 50,000-seater Chapel & Conference Facility, 50 family recreational rooms, Bible School, Vocational Skills Training Center, Leadership Institute, and Youth Talent Center.",
        },
        {
          title: 'Empower Staff & Support Missionaries',
          description:
            'Sustaining full-time pastoral staff, counseling, and missionaries spreading the Gospel across Tanzania and around the world.',
        },
      ],
      pastorWelcome: {
        pastorName: 'Rev. Dr. Sako Mayrick',
        greetingHeading: 'A Warm Welcome from Rev. Dr. Sako Mayrick',
        greetingSummary:
          'From the moment you walk through the doors of Success Chapel, you are welcomed into a safe, loving family where people from all walks of life experience Christ, uplifting worship, and a relevant Word for everyday life.',
      },
    },
  })

  await payload.updateGlobal({
    slug: 'church-settings',
    locale: 'sw',
    data: {
      registrationInfo:
        'Imesajiliwa chini ya Sheria ya Tanzania CAP. 337 (Usajili Na. 22292) · Mwanachama wa CPCT',
      tagline: '"Yote yanawezekana kwake aaminiye" — Luka 9:23',
      aboutStory:
        'Kanisa letu lilianza kama ushirika wa nyumbani na kuhamia Makao Makuu huko Nzinje Zuzu, Dodoma. Success of Christ Church (SCC) limesajiliwa chini ya CAP. 337 (Usajili Na. 22292) na ni mwanachama wa CPCT, likiongozwa na Bodi ya Wadhamini na Bodi ya Kanisa.',
      visionText:
        'Maono ya kanisa ni kulea familia ya waamini jumuishi wanaomjua Yesu binafsi na kufanikiwa kiroho, kifedha na kiafya kwa utukufu wa Mungu (3 Yohana 1:2).',
      missionText:
        'Kuwajenga waamini wenye uwezo wa kusikia sauti ya Mungu kwa mafanikio endelevu katika kila eneo la maisha na kuwasaidia watu kumfahamu Kristo binafsi.',
      communityOverview:
        'Wachungaji na watumishi wetu wako tayari kusimama nawe katika maombi, ushauri na huduma ya ana kwa ana ili usitembee peke yako katika nyakati ngumu.',
      pastorWelcome: {
        pastorName: 'Rev. Dr. Sako Mayrick',
        greetingHeading: 'Karibu Nyumbani — Ujumbe wa Rev. Dr. Sako Mayrick',
        greetingSummary:
          'Tangu unapoingia katika milango ya Success Chapel, unakaribishwa katika familia yenye upendo, ibada yenye kuinua, na Neno la Mungu linalogusa maisha yako ya kila siku.',
      },
    },
  })
  console.log('[extract-seed] Updated ChurchSettings global (EN + SW) with all extracted content')

  // 4. Update Dar es Salaam branch with exact real address from extracted sources
  const darBranch = await payload.find({
    collection: 'church-branches',
    where: { slug: { equals: 'dar-es-salaam' } },
    limit: 1,
  })
  if (darBranch.docs[0]) {
    await payload.update({
      collection: 'church-branches',
      id: darBranch.docs[0].id,
      locale: 'en',
      data: {
        address: 'Majumba Sita, Opposite Airwing along Nyerere Road, Dar es Salaam',
      },
    })
    await payload.update({
      collection: 'church-branches',
      id: darBranch.docs[0].id,
      locale: 'sw',
      data: {
        address: 'Majumba Sita, Mkabili na Airwing barabara ya Nyerere, Dar es Salaam',
      },
    })
    console.log('[extract-seed] Updated Dar es Salaam branch with exact Majumba Sita address')
  }

  // 5. Seed real recurring church events extracted from successchapel.or.tz
  const now = Date.now()
  const extractedEvents = [
    {
      slug: 'morning-star-prayer',
      startDate: new Date(now + 2 * 86400_000).toISOString(),
      en: {
        title: 'Morning Star Prayer (Mon–Fri, 6:00–6:30 AM)',
        locationText: 'Success Chapel HQ & Online Radio',
      },
      sw: {
        title: 'Maombi ya Morning Star (Jumatatu–Ijumaa, 6:00–6:30 Asubuhi)',
        locationText: 'Makao Makuu Success Chapel & Redio',
      },
    },
    {
      slug: 'healing-schools-mon-fri',
      startDate: new Date(now + 5 * 86400_000).toISOString(),
      en: {
        title: 'Healing Schools (Monday & Friday, 5:00–6:30 PM)',
        locationText: 'Success Chapel Main Sanctuary, Nzinje Zuzu, Dodoma',
      },
      sw: {
        title: 'Shule za Uponyaji (Jumatatu na Ijumaa, 11:00–12:30 Jioni)',
        locationText: 'Kanisa Kuu Success Chapel, Nzinje Zuzu, Dodoma',
      },
    },
    {
      slug: 'success-youth-series-saturday',
      startDate: new Date(now + 6 * 86400_000).toISOString(),
      en: {
        title: 'Success Youth Series (Every Saturday, 3:00–5:00 PM)',
        locationText: 'Success Chapel Youth Hall, Dodoma',
      },
      sw: {
        title: 'Mfululizo wa Vijana — Success Youth Series (Kila Jumamosi)',
        locationText: 'Ukumbi wa Vijana Success Chapel, Dodoma',
      },
    },
  ]

  for (const ev of extractedEvents) {
    const exists = await payload.find({
      collection: 'events',
      where: { slug: { equals: ev.slug } },
      limit: 1,
    })
    if (exists.docs.length === 0) {
      const created = await payload.create({
        collection: 'events',
        locale: 'en',
        data: {
          slug: ev.slug,
          startDate: ev.startDate,
          isFeatured: true,
          title: ev.en.title,
          locationText: ev.en.locationText,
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
      console.log(`[extract-seed] Created event: ${ev.slug}`)
    }
  }

  console.log('[extract-seed] Complete! All extracted successchapel.or.tz content is now in PostgreSQL.')
  process.exit(0)
}

seedExtracted().catch((err) => {
  console.error('[extract-seed] Failed:', err)
  process.exit(1)
})
