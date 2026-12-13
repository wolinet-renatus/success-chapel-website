import React from 'react'
import Link from 'next/link'
import { ArrowLeft, CheckCircle2, Heart, MapPin, ShieldCheck, Users } from 'lucide-react'

export const dynamic = 'force-dynamic'

const BELIEFS = [
  {
    enTitle: 'The Authority of Scripture',
    swTitle: 'Mamlaka ya Maandiko Matakatifu',
    enBody: 'We believe the Bible is the inspired, infallible Word of God and the final authority for faith and life.',
    swBody: 'Tunaamini Biblia ni Neno la Mungu lililovuviwa na ndilo mwongozo mkuu wa imani na maisha.',
  },
  {
    enTitle: 'Salvation Through Jesus Christ',
    swTitle: 'Wokovu Kupitia Yesu Kristo',
    enBody: 'We believe in personal salvation by grace through faith in Jesus Christ, His death, and resurrection.',
    swBody: 'Tunaamini katika wokovu binafsi kwa neema kupitia imani katika Yesu Kristo, kifo na ufufuo Wake.',
  },
  {
    enTitle: 'The Power of the Holy Spirit',
    swTitle: 'Nguvu ya Roho Mtakatifu',
    enBody: 'We believe in the active work and gifts of the Holy Spirit empowering believers for holy living and bold witness.',
    swBody: 'Tunaamini katika kazi na karama za Roho Mtakatifu zinazowatia nguvu waamini kuishi maisha matakatifu.',
  },
  {
    enTitle: 'Wholistic Kingdom Prosperity',
    swTitle: 'Mafanikio Kamili ya Ufalme wa Mungu',
    enBody: 'Anchored in Luke 9:23 and 3 John 1:2, we empower believers to thrive spiritually, financially, and in health.',
    swBody: 'Tukisimama katika Luka 9:23 na 3 Yohana 1:2, tunawajenga waamini kufanikiwa kiroho, kifedha na kiafya.',
  },
]

export default async function AboutPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  const params = await searchParams
  const lang: 'en' | 'sw' = params?.lang === 'sw' ? 'sw' : 'en'

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0B1F3A] py-16 text-white">
        <img
          src="/images/church/campus-dodoma.jpg"
          alt="Success Chapel Headquarters Dodoma"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08172C]/95 via-[#0B1F3A]/85 to-[#08172C]/60" />

        <div className="container relative mx-auto space-y-4">
          <Link
            href={lang === 'sw' ? '/?lang=sw' : '/'}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5D061] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === 'sw' ? 'Rudi Nyumbani' : 'Back to Home'}</span>
          </Link>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            {lang === 'sw' ? 'Kuhusu Success Chapel' : 'About Success Chapel'}
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-slate-200 leading-relaxed">
            {lang === 'sw'
              ? 'Success of Christ Church (Success Chapel) — Makao Makuu Nzinje Zuzu, Dodoma, Tanzania.'
              : 'Success of Christ Church (Success Chapel) — Headquartered at Nzinje Zuzu, Dodoma, Tanzania.'}
          </p>
        </div>
      </section>

      {/* Our Story + Vision & Mission */}
      <section className="container mx-auto mt-12 grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-[#9E720A]">
            {lang === 'sw' ? 'Historia Yetu' : 'Our Story'}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A]">
            {lang === 'sw'
              ? 'Kutoka Ushirika wa Nyumbani hadi Huduma ya Kimataifa'
              : 'From Home Fellowship to a Growing Global Ministry'}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-slate-600">
            {lang === 'sw'
              ? 'Success of Christ Church (Success Chapel) ilianza kama ushirika wa nyumbani na kuhamia Makao Makuu yake ya sasa huko Nzinje Zuzu, Dodoma mwaka 2022. Tumesajiliwa chini ya Sheria ya Tanzania CAP. 337 (Usajili Na. 22292) na ni mwanachama wa Baraza la Makanisa ya Kipentekoste Tanzania (CPCT).'
              : 'Success of Christ Church (Success Chapel) began as a humble home fellowship and moved to its headquarters at Nzinje Zuzu, Dodoma in 2022. Registered under CAP. 337 of the Laws of Tanzania (Registration No. 22292), we are a proud member institution of the Council of Pentecostal Churches of Tanzania (CPCT).'}
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-slate-600">
            {lang === 'sw'
              ? 'Chini ya mpango wetu wa upanuzi, tawi la Dar es Salaam tayari limeanza ibada, na tunatarajia kufungua matawi Mbeya, Arusha na Mwanza kufikia mwaka 2027.'
              : 'Under our national expansion plan, our Dar es Salaam branch is already holding active services, with new campuses planned in Mbeya, Arusha, and Mwanza by 2027 — alongside global digital outreach through YouTube and 24/7 Success Online Radio.'}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl bg-[#0B1F3A] p-6 text-white shadow-md">
            <Heart className="mb-3 h-7 w-7 text-[#F5D061]" />
            <h3 className="text-lg font-bold">
              {lang === 'sw' ? 'Maono Yetu (Vision)' : 'Our Vision'}
            </h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-200">
              {lang === 'sw'
                ? 'Kulea familia ya waamini jumuishi wanaomjua Yesu binafsi na kufanikiwa kiroho, kifedha na kiafya kwa utukufu wa Mungu.'
                : 'To raise a family of inclusive believers empowered to know Jesus in person and to prosper spiritually, financially, and in health, to the glory of God.'}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <ShieldCheck className="mb-3 h-7 w-7 text-[#9E720A]" />
            <h3 className="text-lg font-bold text-[#0B1F3A]">
              {lang === 'sw' ? 'Usajili na Ushirika' : 'Governance & Affiliation'}
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-slate-600">
              <li>• CAP. 337 Registration No. 22292</li>
              <li>• Member: CPCT (Tanzania)</li>
              <li>• Board of Trustees &amp; Church Board</li>
              <li>• HQ: Nzinje Zuzu, Dodoma</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Statement of Faith */}
      <section className="container mx-auto mt-16">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#9E720A]">
            {lang === 'sw' ? 'Tunachoamini' : 'What We Believe'}
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0B1F3A]">
            {lang === 'sw' ? 'Tamko la Imani' : 'Statement of Faith'}
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {BELIEFS.map((b) => (
            <div key={b.enTitle} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#9E720A] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-lg font-bold text-[#0B1F3A]">
                    {lang === 'sw' ? b.swTitle : b.enTitle}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {lang === 'sw' ? b.swBody : b.enBody}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership */}
      <section className="container mx-auto mt-16">
        <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm grid gap-8 lg:grid-cols-3 lg:items-center">
          <div className="overflow-hidden rounded-2xl">
            <img
              src="/images/church/pastor-welcome.jpg"
              alt="Rev. Dr. Sako Mayrick"
              className="aspect-[4/3] w-full object-cover object-top"
            />
          </div>
          <div className="lg:col-span-2 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#9E720A]">
              {lang === 'sw' ? 'Uongozi wa Kanisa' : 'Church Leadership'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A]">
              Rev. Dr. Sako Mayrick
            </h2>
            <p className="text-sm font-semibold text-slate-500">
              Senior Pastor · Success of Christ Church (Success Chapel)
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              {lang === 'sw'
                ? 'Rev. Dr. Sako Mayrick anaongoza Success Chapel pamoja na Bodi ya Wadhamini na Bodi ya Kanisa, akihudumia waamini hapa Dodoma, Dar es Salaam na kimataifa kupitia YouTube na Success Online Radio.'
                : 'Rev. Dr. Sako Mayrick leads Success Chapel alongside the Board of Trustees and Church Board, equipping believers across Dodoma, Dar es Salaam, and the global diaspora through sound biblical teaching and compassionate ministry.'}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={lang === 'sw' ? '/sermons?lang=sw' : '/sermons'}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#153560] transition"
              >
                <Users className="h-4 w-4 text-[#F5D061]" />
                <span>{lang === 'sw' ? 'Tazama Mahubiri' : 'Watch Sermons'}</span>
              </Link>
              <Link
                href="/#visit"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0B1F3A] hover:bg-slate-100 transition"
              >
                <MapPin className="h-4 w-4 text-[#9E720A]" />
                <span>{lang === 'sw' ? 'Panga Kutembelea' : 'Plan Your Visit'}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
